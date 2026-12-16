<#
    deploy-iis.ps1 — Despliega el sitio Corolario en IIS
    -----------------------------------------------------
    EJECUTAR COMO ADMINISTRADOR.

    Por defecto:
      - Copia los archivos del sitio a  C:\inetpub\corolario
      - Crea el grupo de aplicaciones   CorolarioPool (sin codigo administrado)
      - Crea el sitio                    Corolario  en  http://localhost:8080
      - NO toca el "Default Web Site"

    Ejemplos:
      .\deploy-iis.ps1
      .\deploy-iis.ps1 -Port 80 -HostHeader "corolario.net"
      .\deploy-iis.ps1 -SiteName "Corolario" -DeployPath "C:\inetpub\corolario"
#>

[CmdletBinding()]
param(
    [string]$SiteName   = "Corolario",
    [string]$AppPool    = "CorolarioPool",
    [string]$DeployPath = "C:\inetpub\corolario",
    [int]$Port          = 8080,
    [string]$HostHeader = ""
)

$ErrorActionPreference = "Stop"

# --- Comprobar privilegios de administrador ---
$admin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) {
    Write-Error "Este script necesita ejecutarse como ADMINISTRADOR. Cierra y abre PowerShell con 'Ejecutar como administrador'."
    return
}

Import-Module WebAdministration -ErrorAction Stop
$src = $PSScriptRoot

Write-Host "==> Copiando archivos a $DeployPath ..." -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $DeployPath | Out-Null
# Copiar solo lo que sirve el sitio (excluir fuentes de proyecto)
$exclude = @(".git", ".gitignore", "deploy-iis.ps1", "README.md", "CLAUDE.md", "CNAME")
Get-ChildItem -Path $src -Force | Where-Object { $exclude -notcontains $_.Name } | ForEach-Object {
    Copy-Item $_.FullName -Destination $DeployPath -Recurse -Force
}

Write-Host "==> Dando permisos de lectura a IIS_IUSRS ..." -ForegroundColor Cyan
$acl = Get-Acl $DeployPath
$rule = New-Object System.Security.AccessControl.FileSystemAccessRule("IIS_IUSRS","ReadAndExecute","ContainerInherit,ObjectInherit","None","Allow")
$acl.SetAccessRule($rule)
Set-Acl $DeployPath $acl

Write-Host "==> Configurando grupo de aplicaciones $AppPool ..." -ForegroundColor Cyan
if (-not (Test-Path "IIS:\AppPools\$AppPool")) { New-WebAppPool -Name $AppPool | Out-Null }
# Sitio estatico: sin codigo administrado
Set-ItemProperty "IIS:\AppPools\$AppPool" -Name managedRuntimeVersion -Value ""

Write-Host "==> Configurando sitio $SiteName ..." -ForegroundColor Cyan
if (Test-Path "IIS:\Sites\$SiteName") {
    Set-ItemProperty "IIS:\Sites\$SiteName" -Name physicalPath -Value $DeployPath
    Set-ItemProperty "IIS:\Sites\$SiteName" -Name applicationPool -Value $AppPool
} else {
    $params = @{ Name = $SiteName; PhysicalPath = $DeployPath; ApplicationPool = $AppPool; Port = $Port }
    if ($HostHeader) { $params["HostHeader"] = $HostHeader }
    New-Website @params | Out-Null
}

Start-WebAppPool -Name $AppPool -ErrorAction SilentlyContinue
Start-Website   -Name $SiteName -ErrorAction SilentlyContinue

$url = if ($HostHeader) { "http://$HostHeader" + ($(if($Port -ne 80){":$Port"})) } else { "http://localhost:$Port" }
Write-Host ""
Write-Host "  Listo. Sitio '$SiteName' publicado en: $url" -ForegroundColor Green
Write-Host "  Carpeta fisica: $DeployPath" -ForegroundColor Green
