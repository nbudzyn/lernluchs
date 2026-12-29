[CmdletBinding()]
param(
  [Parameter(Mandatory, Position=0)]
  [ValidateSet('unit','docs','e2e','check','build','dev')]
  [string]$Action,
  [ValidatePattern('\A(?:scripts|tests|e2e)/(?:[\w-]+/)*[\w.-]+\.(?:ts|tsx|mjs)\z')]
  [string]$File,
  [ValidatePattern('\A[a-z][a-z-]*\z')]
  [string]$Vertical
)
$ErrorActionPreference = 'Stop'
if (($File -and $Vertical) -or (($File -or $Vertical) -and $Action -notin 'unit','e2e')) {
  throw 'Choose one filter for unit or e2e.'
}
$tasks = @{unit='test:unit'; docs='test:docs'; e2e='test:e2e:local'; check='check'; build='build'; dev='dev'}
$arguments = @('run','--silent',$tasks[$Action])
if ($File) { $arguments += @('--',$File) }
if ($Vertical) { $arguments += @('--','--vertical',$Vertical) }

$previous = @{}
foreach ($key in 'Path','SWC_NATIVE_BINDING_CACHE','LERNLUCHS_NODE','LERNLUCHS_NPM') {
  $previous[$key] = [Environment]::GetEnvironmentVariable($key)
}
$temp = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$shim = Join-Path $temp 'npm.cmd'
New-Item -ItemType Directory -Path $temp | Out-Null
try {
  . "$PSScriptRoot\local-node.ps1"
  Set-Content -LiteralPath $shim -Encoding Ascii -Value '@"%LERNLUCHS_NODE%" "%LERNLUCHS_NPM%" %*'
  $env:LERNLUCHS_NODE = $node
  $env:LERNLUCHS_NPM = $npm
  $env:Path = "$temp;$env:Path"
  Push-Location (Split-Path -Parent $PSScriptRoot)
  try {
    & $node $npm @arguments
    $code = $LASTEXITCODE
  } finally { Pop-Location }
} finally {
  foreach ($key in $previous.Keys) {
    [Environment]::SetEnvironmentVariable($key, $previous[$key], 'Process')
  }
  if (Test-Path -LiteralPath $shim) { Remove-Item -LiteralPath $shim }
  [IO.Directory]::Delete($temp)
}
exit $code
