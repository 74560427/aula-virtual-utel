param(
    [string]$Root = "G:\Mi unidad\utel\aula-virtual"
)

$ErrorActionPreference = "Stop"
$out = Join-Path $Root "_auditoria_utel"
New-Item -ItemType Directory -Path $out -Force | Out-Null

$files = Get-ChildItem -LiteralPath $Root -File -Recurse -Force |
    Where-Object { $_.FullName -notlike "$out*" }

$refs = @()
$broken = @()
$used = @{}

foreach ($f in $files) {
    if ($f.Extension -notmatch '^\.(html?|css|js|mjs|json|xml|php|txt)$') {
        continue
    }

    $content = [IO.File]::ReadAllText($f.FullName)

    $matches = [regex]::Matches(
        $content,
        '(?i)(?:src|href|poster|data-src|data-url)\s*=\s*["'']([^"'']+)["'']|url\(\s*["'']?([^)"'']+)'
    )

    foreach ($m in $matches) {
        $url = if ($m.Groups[1].Success) {
            $m.Groups[1].Value
        } else {
            $m.Groups[2].Value
        }

        if (!$url -or $url -match '^(https?:|data:|blob:|mailto:|tel:|javascript:|#|//)') {
            continue
        }

        $clean = ($url -split '[?#]')[0] -replace '\\','/'
        try {
            if ($clean.StartsWith('/')) {
                $target = Join-Path $Root ($clean.TrimStart('/'))
            } else {
                $target = Join-Path $f.DirectoryName $clean
            }

            $target = [IO.Path]::GetFullPath($target)

            if (!$target.StartsWith($Root, [StringComparison]::OrdinalIgnoreCase)) {
                continue
            }

            $exists = Test-Path -LiteralPath $target -PathType Leaf

            $refs += [pscustomobject]@{
                Origen = $f.FullName.Substring($Root.Length)
                Enlace = $url
                Destino = $target
                Existe = $exists
            }

            if ($exists) {
                $used[$target] = $true
            } else {
                $broken += [pscustomobject]@{
                    Origen = $f.FullName.Substring($Root.Length)
                    Enlace = $url
                    Destino = $target
                }
            }
        } catch {}
    }
}

$extensions = @(
    '.html','.htm','.css','.js','.png','.jpg','.jpeg','.gif',
    '.svg','.webp','.mp4','.webm','.mp3','.m4a','.pdf',
    '.ppt','.pptx','.doc','.docx','.xls','.xlsx','.woff','.woff2'
)

$candidates = foreach ($f in $files) {
    if ($extensions -contains $f.Extension.ToLowerInvariant() -and
        !$used.ContainsKey($f.FullName)) {
        [pscustomobject]@{
            Archivo = $f.FullName.Substring($Root.Length)
            Extension = $f.Extension
            Bytes = $f.Length
            Estado = "REVISAR - NO BORRAR AUTOMATICAMENTE"
        }
    }
}

$refs | Export-Csv "$out\referencias_encontradas.csv" -NoTypeInformation -Encoding UTF8
$broken | Export-Csv "$out\referencias_rotas.csv" -NoTypeInformation -Encoding UTF8
$candidates | Export-Csv "$out\posibles_no_referenciados.csv" -NoTypeInformation -Encoding UTF8

@"
AUDITORIA AULA UTEL
Fecha: $(Get-Date)
Archivos encontrados: $($files.Count)
Referencias detectadas: $($refs.Count)
Referencias rotas: $($broken.Count)
Posibles no referenciados: $(@($candidates).Count)

No se ha eliminado ni modificado ningun archivo.
Los candidatos necesitan revision manual.
"@ | Set-Content "$out\resumen.txt" -Encoding UTF8

Write-Host ""
Write-Host "AUDITORIA TERMINADA" -ForegroundColor Green
Write-Host "Archivos: $($files.Count)"
Write-Host "Referencias rotas: $($broken.Count)"
Write-Host "Candidatos: $(@($candidates).Count)"
Write-Host ""
Write-Host "Informes guardados en: $out" -ForegroundColor Cyan
