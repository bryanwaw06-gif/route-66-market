Add-Type -AssemblyName System.Drawing

$srcDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits\raw"
$outDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img\spirits"
$maxDim = 900

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$pngCodec  = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/png' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)

Get-ChildItem $srcDir -File | ForEach-Object {
    $ext = $_.Extension.ToLower()
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    try {
        $w = $img.Width; $h = $img.Height
        $scale = [math]::Min(1.0, $maxDim / [math]::Max($w, $h))
        $newW = [int]([math]::Round($w * $scale))
        $newH = [int]([math]::Round($h * $scale))

        $bmp = New-Object System.Drawing.Bitmap($newW, $newH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)
        $g.Dispose()

        if ($ext -eq '.png') {
            $outPath = Join-Path $outDir ($_.BaseName + '.png')
            $bmp.Save($outPath, $pngCodec, $null)
        } else {
            # flatten onto white for jpg (no alpha in source jpg anyway)
            $flat = New-Object System.Drawing.Bitmap($newW, $newH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
            $g2 = [System.Drawing.Graphics]::FromImage($flat)
            $g2.Clear([System.Drawing.Color]::White)
            $g2.DrawImage($bmp, 0, 0)
            $g2.Dispose()
            $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]85)
            $outPath = Join-Path $outDir ($_.BaseName + '.jpg')
            $flat.Save($outPath, $jpegCodec, $encParams)
            $flat.Dispose()
        }
        $bmp.Dispose()
        $newSize = (Get-Item $outPath).Length
        Write-Output "$($_.Name) -> $(Split-Path $outPath -Leaf) ($newW x $newH, $([math]::Round($newSize/1024))KB)"
    } finally {
        $img.Dispose()
    }
}
Write-Output "DONE"
