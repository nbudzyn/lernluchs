$bin = $env:LERNLUCHS_NODE_BIN
if (!$bin) { $bin = Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin' }
$bin = (Resolve-Path -LiteralPath $bin -ErrorAction Stop).ProviderPath
$node = Join-Path $bin 'node.exe'
$cli = Join-Path $env:ProgramFiles 'nodejs\node_modules\npm\bin'
$npm = Join-Path $cli 'npm-cli.js'
$version = & $node --version
if ($LASTEXITCODE -ne 0 -or $version -notmatch '^v24\.') { throw 'Node 24 required.' }
$userProfilePath = [Environment]::GetFolderPath([Environment+SpecialFolder]::UserProfile)
if ([string]::IsNullOrWhiteSpace($userProfilePath)) { throw 'Missing Windows user profile.' }
$env:Path = "$bin;$env:Path"
$env:SWC_NATIVE_BINDING_CACHE = Join-Path $userProfilePath '.swc-cache'
