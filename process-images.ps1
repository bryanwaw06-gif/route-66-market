Add-Type -AssemblyName System.Drawing

$srcDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market"
$outDir = "C:\Users\bryan\OneDrive\Pictures\Route 66 market\assets\img"

# jpeg encoder with quality param
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)

function Save-Resized {
    param(
        [string]$SourceFile,
        [bool]$Rotate,
        [string]$OutName,
        [int]$TargetWidth,
        [int]$Quality = 80
    )
    $path = Join-Path $srcDir $SourceFile
    $img = [System.Drawing.Image]::FromFile($path)
    try {
        if ($Rotate) {
            $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone)
        }
        $w = $img.Width
        $h = $img.Height
        $ratio = $TargetWidth / $w
        $newW = $TargetWidth
        $newH = [int]([math]::Round($h * $ratio))

        $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
        $bmp.SetResolution($img.HorizontalResolution, $img.VerticalResolution)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)
        $g.Dispose()

        $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]$Quality)
        $outPath = Join-Path $outDir $OutName
        $bmp.Save($outPath, $jpegCodec, $encParams)
        $bmp.Dispose()
        Write-Output "Saved $OutName ($newW x $newH)"
    }
    finally {
        $img.Dispose()
    }
}

# Hero - storefront
Save-Resized -SourceFile "IMG_1637.JPG" -Rotate $false -OutName "hero-2200.jpg" -TargetWidth 2200 -Quality 80
Save-Resized -SourceFile "IMG_1637.JPG" -Rotate $false -OutName "hero-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1637.JPG" -Rotate $false -OutName "hero-700.jpg"  -TargetWidth 700  -Quality 78

# Gas - Tripco
Save-Resized -SourceFile "IMG_1634.JPG" -Rotate $false -OutName "gas-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1634.JPG" -Rotate $false -OutName "gas-700.jpg"  -TargetWidth 700  -Quality 78

# Liquor counter (register/liquor wall)
Save-Resized -SourceFile "IMG_1629.JPG" -Rotate $false -OutName "liquor-1600.jpg" -TargetWidth 1600 -Quality 80
Save-Resized -SourceFile "IMG_1629.JPG" -Rotate $false -OutName "liquor-900.jpg"  -TargetWidth 900  -Quality 78

# Mixed drink bags feature (cups/minis/counter detail)
Save-Resized -SourceFile "IMG_1631.JPG" -Rotate $true -OutName "mixedbags-1800.jpg" -TargetWidth 1800 -Quality 78
Save-Resized -SourceFile "IMG_1631.JPG" -Rotate $true -OutName "mixedbags-900.jpg"  -TargetWidth 900  -Quality 76

# Wine cooler
Save-Resized -SourceFile "IMG_1619.JPG" -Rotate $true -OutName "winecooler-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1619.JPG" -Rotate $true -OutName "winecooler-700.jpg"  -TargetWidth 700  -Quality 78

# Soda / beer cooler
Save-Resized -SourceFile "IMG_1622.JPG" -Rotate $true -OutName "sodacooler-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1622.JPG" -Rotate $true -OutName "sodacooler-700.jpg"  -TargetWidth 700  -Quality 78

# Energy drinks / juices
Save-Resized -SourceFile "IMG_1623.JPG" -Rotate $true -OutName "energydrinks-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1623.JPG" -Rotate $true -OutName "energydrinks-700.jpg"  -TargetWidth 700  -Quality 78

# Candy aisle
Save-Resized -SourceFile "IMG_1620.JPG" -Rotate $true -OutName "candy-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1620.JPG" -Rotate $true -OutName "candy-700.jpg"  -TargetWidth 700  -Quality 78

# Chips aisle
Save-Resized -SourceFile "IMG_1628.JPG" -Rotate $true -OutName "chips-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1628.JPG" -Rotate $true -OutName "chips-700.jpg"  -TargetWidth 700  -Quality 78

# Convenience essentials (pet/auto)
Save-Resized -SourceFile "IMG_1625.JPG" -Rotate $true -OutName "convenience-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1625.JPG" -Rotate $true -OutName "convenience-700.jpg"  -TargetWidth 700  -Quality 78

# Grocery aisle
Save-Resized -SourceFile "IMG_1621.JPG" -Rotate $true -OutName "grocery-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1621.JPG" -Rotate $true -OutName "grocery-700.jpg"  -TargetWidth 700  -Quality 78

# Water tower (Americana art)
Save-Resized -SourceFile "IMG_1639.JPG" -Rotate $true -OutName "watertower-1400.jpg" -TargetWidth 1400 -Quality 80
Save-Resized -SourceFile "IMG_1639.JPG" -Rotate $true -OutName "watertower-700.jpg"  -TargetWidth 700  -Quality 78

# Sign detail (66 Americana)
Save-Resized -SourceFile "IMG_1640.JPG" -Rotate $true -OutName "signdetail-1200.jpg" -TargetWidth 1200 -Quality 80
Save-Resized -SourceFile "IMG_1640.JPG" -Rotate $true -OutName "signdetail-700.jpg"  -TargetWidth 700  -Quality 78

Write-Output "DONE"
