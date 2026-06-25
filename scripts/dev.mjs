import { execFileSync, spawn } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, ".next-yearbook");
const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");

function powershellString(value) {
  return `'${value.replaceAll("'", "''")}'`;
}

function stopWindowsNextDevProcesses() {
  const script = `
$project = ${powershellString(projectRoot)}
$all = Get-CimInstance Win32_Process
$nextNodes = $all | Where-Object {
  $_.Name -eq 'node.exe' -and
  $_.CommandLine -like "*$project*" -and
  $_.CommandLine -like '*next*'
}
$targets = @()
foreach ($proc in $nextNodes) {
  $targets += $proc.ProcessId
  $parent = $all | Where-Object {
    $_.ProcessId -eq $proc.ParentProcessId -and
    $_.Name -eq 'node.exe' -and
    $_.CommandLine -like '*npm-cli.js*run dev*'
  }
  if ($parent) {
    $targets += $parent.ProcessId
  }
}
$targets = $targets | Sort-Object -Unique
if ($targets.Count -gt 0) {
  Stop-Process -Id $targets -Force -ErrorAction SilentlyContinue
  Write-Output "Stopped old Next dev processes: $($targets -join ', ')"
}
`;

  execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", script], {
    cwd: projectRoot,
    stdio: "inherit",
  });
}

function removeDistDir() {
  if (!existsSync(distDir)) return;

  rmSync(distDir, {
    force: true,
    maxRetries: 5,
    recursive: true,
    retryDelay: 500,
  });
}

const shouldCleanDistDir =
  process.argv.includes("--clean") || process.env.CLEAN_NEXT_CACHE === "1";

if (process.platform === "win32") {
  stopWindowsNextDevProcesses();
}

if (shouldCleanDistDir) {
  removeDistDir();
}

const child = spawn(process.execPath, [nextBin, "dev"], {
  cwd: projectRoot,
  env: process.env,
  stdio: "inherit",
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    child.kill(signal);
  });
}

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
