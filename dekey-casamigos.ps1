Add-Type -AssemblyName System.Drawing

$srcDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits\raw"
$outDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits"
$maxDim = 900
$pngCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/png' }

$name = "casamigos-cristalino-reposado.jpg"
$path = Join-Path $srcDir $name
$src = [System.Drawing.Bitmap]::FromFile($path)
$w = $src.Width; $h = $src.Height
$scale = [math]::Min(1.0, $maxDim / [math]::Max($w, $h))
$newW = [int]([math]::Round($w * $scale))
$newH = [int]([math]::Round($h * $scale))

$resized = New-Object System.Drawing.Bitmap($newW, $newH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($resized)
$g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($src, 0, 0, $newW, $newH)
$g.Dispose()
$src.Dispose()

# wider range to catch the shadowed grays, still gated on low saturation so the bottle/label (which has real color+contrast) is preserved
$lowT = 120.0
$highT = 248.0

for ($y = 0; $y -lt $newH; $y++) {
    for ($x = 0; $x -lt $newW; $x++) {
        $px = $resized.GetPixel($x, $y)
        $brightness = ($px.R + $px.G + $px.B) / 3.0
        $sat = [math]::Max($px.R,[math]::Max($px.G,$px.B)) - [math]::Min($px.R,[math]::Min($px.G,$px.B))
        if ($brightness -ge $lowT -and $sat -le 20) {
            if ($brightness -ge $highT) {
                $newA = 0
            } else {
                $t = ($brightness - $lowT) / ($highT - $lowT)
                $newA = [int](255 * (1 - $t))
            }
            if ($newA -lt $px.A) {
                $resized.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($newA, $px.R, $px.G, $px.B))
            }
        }
    }
}

$outPath = Join-Path $outDir "casamigos-cristalino-reposado.png"
$resized.Save($outPath, $pngCodec, $null)
$resized.Dispose()
Write-Output "DONE -> $outPath"
