Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits\raw\basil-haydens.png"
$outPath = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits\basil-haydens.png"
$pngCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/png' }

$src = [System.Drawing.Bitmap]::FromFile($srcPath)
$w = $src.Width
$h = $src.Height

$minX = $w; $maxX = 0; $minY = $h; $maxY = 0
$alphaThreshold = 10

for ($y = 0; $y -lt $h; $y += 2) {
    for ($x = 0; $x -lt $w; $x += 2) {
        $px = $src.GetPixel($x, $y)
        if ($px.A -gt $alphaThreshold) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Output "Content bounding box: x=$minX-$maxX y=$minY-$maxY (canvas ${w}x${h})"

# small margin around the detected content
$marginX = [int](($maxX - $minX) * 0.04)
$marginY = [int](($maxY - $minY) * 0.02)
$cropX = [math]::Max(0, $minX - $marginX)
$cropY = [math]::Max(0, $minY - $marginY)
$cropW = [math]::Min($w - $cropX, ($maxX - $minX) + 2 * $marginX)
$cropH = [math]::Min($h - $cropY, ($maxY - $minY) + 2 * $marginY)

Write-Output "Cropping to: x=$cropX y=$cropY w=$cropW h=$cropH"

$cropped = New-Object System.Drawing.Bitmap($cropW, $cropH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($cropped)
$g.DrawImage($src, (New-Object System.Drawing.Rectangle(0,0,$cropW,$cropH)), (New-Object System.Drawing.Rectangle($cropX,$cropY,$cropW,$cropH)), [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$src.Dispose()

# resize so height matches ~900 (consistent with the other processed bottle images)
$maxDim = 900
$scale = [math]::Min(1.0, $maxDim / [math]::Max($cropW, $cropH))
$newW = [int]([math]::Round($cropW * $scale))
$newH = [int]([math]::Round($cropH * $scale))

$final = New-Object System.Drawing.Bitmap($newW, $newH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g2 = [System.Drawing.Graphics]::FromImage($final)
$g2.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.DrawImage($cropped, 0, 0, $newW, $newH)
$g2.Dispose()
$cropped.Dispose()

$final.Save($outPath, $pngCodec, $null)
$final.Dispose()
Write-Output "DONE -> $outPath ($newW x $newH)"
