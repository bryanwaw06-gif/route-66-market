Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\bryan\OneDrive\Pictures\cold sandwhiches\IMG_1676.JPG"
$outDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img"
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)

# 1. Load + rotate upright
$img = [System.Drawing.Image]::FromFile($srcPath)
$img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone)

# 2. Crop tight to the cooler unit itself (drop countertop/reflections left, red sign + other cooler right,
#    excess ceiling top, plain gray compressor grille at bottom) - keeps the "Fresh Selections" branding band
$cropRect = New-Object System.Drawing.Rectangle(212, 81, 2681, 3538)
$cropped = New-Object System.Drawing.Bitmap($cropRect.Width, $cropRect.Height)
$g = [System.Drawing.Graphics]::FromImage($cropped)
$g.DrawImage($img, (New-Object System.Drawing.Rectangle(0,0,$cropRect.Width,$cropRect.Height)), $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$img.Dispose()

# 3. Enhance: modest contrast + saturation + brightness lift via color matrix
function Get-EnhancedBitmap($bmp, $brightness, $contrast, $saturation) {
    $w = $bmp.Width; $h = $bmp.Height
    $result = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($result)
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

    $sr = 0.3086; $sg = 0.6094; $sb = 0.0820
    $sat = $saturation
    $inv = 1.0 - $sat

    $satCm = New-Object System.Drawing.Imaging.ColorMatrix
    $satCm.Matrix00 = [single](($inv*$sr)+$sat); $satCm.Matrix01 = [single]($inv*$sr);        $satCm.Matrix02 = [single]($inv*$sr)
    $satCm.Matrix10 = [single]($inv*$sg);        $satCm.Matrix11 = [single](($inv*$sg)+$sat); $satCm.Matrix12 = [single]($inv*$sg)
    $satCm.Matrix20 = [single]($inv*$sb);        $satCm.Matrix21 = [single]($inv*$sb);        $satCm.Matrix22 = [single](($inv*$sb)+$sat)
    $satCm.Matrix33 = [single]1.0
    $satCm.Matrix44 = [single]1.0

    $c = $contrast
    $t = [single]((1.0 - $c) / 2.0 + $brightness)
    $contrastMatrix = New-Object System.Drawing.Imaging.ColorMatrix
    $contrastMatrix.Matrix00 = [single]$c
    $contrastMatrix.Matrix11 = [single]$c
    $contrastMatrix.Matrix22 = [single]$c
    $contrastMatrix.Matrix33 = [single]1.0
    $contrastMatrix.Matrix40 = $t
    $contrastMatrix.Matrix41 = $t
    $contrastMatrix.Matrix42 = $t
    $contrastMatrix.Matrix44 = [single]1.0

    $attr = New-Object System.Drawing.Imaging.ImageAttributes
    $attr.SetColorMatrix($satCm, [System.Drawing.Imaging.ColorMatrixFlag]::Default, [System.Drawing.Imaging.ColorAdjustType]::Bitmap)
    $g.DrawImage($bmp, (New-Object System.Drawing.Rectangle(0,0,$w,$h)), 0, 0, $w, $h, [System.Drawing.GraphicsUnit]::Pixel, $attr)
    $g.Dispose()

    # second pass: contrast + brightness
    $result2 = New-Object System.Drawing.Bitmap($w, $h)
    $g2 = [System.Drawing.Graphics]::FromImage($result2)
    $attr2 = New-Object System.Drawing.Imaging.ImageAttributes
    $attr2.SetColorMatrix($contrastMatrix, [System.Drawing.Imaging.ColorMatrixFlag]::Default, [System.Drawing.Imaging.ColorAdjustType]::Bitmap)
    $g2.DrawImage($result, (New-Object System.Drawing.Rectangle(0,0,$w,$h)), 0, 0, $w, $h, [System.Drawing.GraphicsUnit]::Pixel, $attr2)
    $g2.Dispose()
    $result.Dispose()
    return $result2
}

$enhanced = Get-EnhancedBitmap $cropped 0.02 1.08 1.18
$cropped.Dispose()

# 4. Save at site's standard carry-card widths (700w + 1200w), matching other cards
foreach ($width in @(700, 1200)) {
    $scale = $width / $enhanced.Width
    $newW = $width
    $newH = [int]([math]::Round($enhanced.Height * $scale))
    $resized = New-Object System.Drawing.Bitmap($newW, $newH)
    $g3 = [System.Drawing.Graphics]::FromImage($resized)
    $g3.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $g3.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g3.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g3.DrawImage($enhanced, 0, 0, $newW, $newH)
    $g3.Dispose()

    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]82)
    $outPath = Join-Path $outDir "sandwiches-$width.jpg"
    $resized.Save($outPath, $jpegCodec, $encParams)
    $resized.Dispose()
    Write-Output "Saved $outPath ($newW x $newH)"
}
$enhanced.Dispose()
Write-Output "DONE"
