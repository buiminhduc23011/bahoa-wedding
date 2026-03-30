# =============================================================================
# SCRIPT NÉN ẢNH - Ba & Hoa Wedding Website
# =============================================================================
#
# MỤC ĐÍCH:
#   Nén tất cả ảnh trong thư mục public/Images/ có dung lượng > 500KB
#   xuống kích thước phù hợp để trang web tải nhanh trên điện thoại.
#
# CÁCH CHẠY (mỗi khi thêm hoặc thay ảnh mới):
#   1. Mở Terminal (PowerShell) tại thư mục gốc dự án
#   2. Chạy lệnh:
#        powershell -ExecutionPolicy Bypass -File compress_all.ps1
#   3. Sau khi chạy xong, tăng ASSETS_VERSION trong src/config.ts
#      (ví dụ: "20260330v1" -> "20260330v2")
#   4. Deploy lên Firebase:
#        npm run build
#        firebase deploy --only hosting --project ba-hoa-wedding
#
# CÀI ĐẶT:
#   - maxSize  : Chiều dài tối đa của cạnh dài nhất (pixel)
#   - quality  : Chất lượng JPEG (0-100, khuyến nghị 80-85)
#   - threshold: Chỉ nén ảnh lớn hơn ngưỡng này (mặc định 500KB)
# =============================================================================

Add-Type -AssemblyName System.Drawing

$folder    = "$PSScriptRoot\public\Images"
$maxSize   = 1200
$quality   = 82
$threshold = 500KB

Get-ChildItem -Path $folder -Filter "*.jpg" | ForEach-Object {
    $file   = $_.FullName
    $sizeMB = [math]::Round($_.Length / 1MB, 2)

    if ($_.Length -gt $threshold) {
        Write-Host "Compressing $($_.Name) ($sizeMB MB)..." -ForegroundColor Yellow

        $img   = [System.Drawing.Image]::FromFile($file)
        $scale = [Math]::Min($maxSize / $img.Width, $maxSize / $img.Height)
        if ($scale -gt 1) { $scale = 1 }

        $newW = [int]($img.Width  * $scale)
        $newH = [int]($img.Height * $scale)

        $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
        $g   = [System.Drawing.Graphics]::FromImage($bmp)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode     = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)

        $codec  = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
        $params = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

        $tmp = $file + ".tmp"
        $bmp.Save($tmp, $codec, $params)
        $g.Dispose(); $bmp.Dispose(); $img.Dispose()
        Move-Item $tmp $file -Force

        $newSizeKB = [math]::Round((Get-Item $file).Length / 1KB, 0)
        Write-Host "  -> Done: $($_.Name) ($newSizeKB KB)" -ForegroundColor Green
    } else {
        Write-Host "Skipping $($_.Name) ($sizeMB MB) - already small" -ForegroundColor Gray
    }
}

Write-Host "`nAll done! Don't forget to:" -ForegroundColor Cyan
Write-Host "  1. Bump ASSETS_VERSION in src/config.ts" -ForegroundColor Cyan
Write-Host "  2. Run: npm run build" -ForegroundColor Cyan
Write-Host "  3. Run: firebase deploy --only hosting --project ba-hoa-wedding" -ForegroundColor Cyan
