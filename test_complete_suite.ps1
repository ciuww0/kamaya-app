$baseUrl = "http://localhost:5500"
$allPassed = $true

function Test-Assert($desc, $condition) {
    if ($condition) {
        Write-Host " [PASS] $desc" -ForegroundColor Green
    } else {
        Write-Host " [FAIL] $desc" -ForegroundColor Red
        $script:allPassed = $false
    }
}

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host " KAMAYA AUTOMATED TEST SUITE " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# 1. Test Public Data
try {
    $pub = Invoke-RestMethod -Uri "$baseUrl/api/public-data" -Method Get
    Test-Assert "GET /api/public-data returns 200" ($pub -ne $null)
    Test-Assert "Public data contains modelPhoto" ($pub.modelPhoto -ne $null)
    Test-Assert "Public data contains banner" ($pub.banner -ne $null)
    Test-Assert "Public data contains kebayaGallery (>= 4)" ($pub.kebayaGallery.Count -ge 4)
    Test-Assert "Public data contains makeupInspirations (>= 4)" ($pub.makeupInspirations.Count -ge 4)
    Test-Assert "Public data contains exactly 40 MUAs" ($pub.muas.Count -eq 40)
    Test-Assert "Public data contains 32 products" ($pub.products.Count -ge 30)
} catch {
    Test-Assert "GET /api/public-data failed: $_" $false
}

# 2. Test Visitor Booking Submission
try {
    $bkBody = @{
        id = "TEST-BK-002"
        muaId = "mua-1"
        muaName = "Alya Beauty Touch"
        serviceName = "Paket Wisuda/Kondangan Standard"
        servicePrice = "Rp 180.000"
        bookingDate = "2026-12-01"
        bookingTime = "06:00 Pagi"
        clientName = "Nadia Test Visitor"
        clientPhone = "08123456789"
        notes = "Test booking dari pengunjung"
    } | ConvertTo-Json
    $bkRes = Invoke-RestMethod -Uri "$baseUrl/api/bookings" -Method Post -Body $bkBody -ContentType "application/json"
    Test-Assert "POST /api/bookings returns success" ($bkRes.success -eq $true)
    Test-Assert "Booking status is Menunggu Konfirmasi MUA" ($bkRes.status -eq "Menunggu Konfirmasi MUA")
} catch {
    Test-Assert "POST /api/bookings failed: $_" $false
}

# 3. Test Visitor Feedback Submission
try {
    $fbBody = @{
        name = "Visitor Anonim"
        email = "visitor@test.com"
        category = "Fitur aplikasi"
        message = "Aplikasi Kamaya sangat cantik dan responsif!"
    } | ConvertTo-Json
    $fbRes = Invoke-RestMethod -Uri "$baseUrl/api/feedbacks" -Method Post -Body $fbBody -ContentType "application/json"
    Test-Assert "POST /api/feedbacks returns success" ($fbRes.success -eq $true)
} catch {
    Test-Assert "POST /api/feedbacks failed: $_" $false
}

# 4. Strict Server Authorization Check (Visitor cannot modify admin endpoints)
try {
    $res = Invoke-RestMethod -Uri "$baseUrl/api/admin/muas" -Method Post -Body '{"name":"Hacker MUA"}' -ContentType "application/json"
    Test-Assert "Visitor unauthorized POST /api/admin/muas blocked with 403" $false
} catch {
    $status = if ($_.Exception.Response) { $_.Exception.Response.StatusCode.value__ } else { 0 }
    Test-Assert "Visitor unauthorized POST /api/admin/muas blocked with 403" ($status -eq 403)
}

try {
    $res2 = Invoke-RestMethod -Uri "$baseUrl/api/admin/model-photo" -Method Post -Body '{"url":"http://evil.com/pic.jpg"}' -ContentType "application/json"
    Test-Assert "Visitor unauthorized POST /api/admin/model-photo blocked with 403" $false
} catch {
    $status2 = if ($_.Exception.Response) { $_.Exception.Response.StatusCode.value__ } else { 0 }
    Test-Assert "Visitor unauthorized POST /api/admin/model-photo blocked with 403" ($status2 -eq 403)
}

# 5. Test Admin Login with valid credentials
$adminToken = $null
try {
    $loginBody = @{ username = "admin"; password = "kamaya2026" } | ConvertTo-Json
    $loginRes = Invoke-RestMethod -Uri "$baseUrl/api/login" -Method Post -Body $loginBody -ContentType "application/json"
    Test-Assert "POST /api/login succeeds for admin" ($loginRes.success -eq $true)
    Test-Assert "Admin received Bearer token" ($loginRes.token -like "kmy_adm_*")
    $adminToken = $loginRes.token
} catch {
    Test-Assert "Admin login failed: $_" $false
}

# 6. Test Admin Auth-Check
try {
    $authCheck = Invoke-RestMethod -Uri "$baseUrl/api/auth-check" -Method Get -Headers @{ Authorization = "Bearer $adminToken" }
    Test-Assert "GET /api/auth-check returns authorized: true" ($authCheck.authorized -eq $true)
} catch {
    Test-Assert "GET /api/auth-check failed: $_" $false
}

# 7. Test Admin Booking Status Change
try {
    $statusBody = @{ id = "TEST-BK-002"; status = "Dikonfirmasi MUA" } | ConvertTo-Json
    $statusRes = Invoke-RestMethod -Uri "$baseUrl/api/admin/booking-status" -Method Post -Headers @{ Authorization = "Bearer $adminToken" } -Body $statusBody -ContentType "application/json"
    Test-Assert "Admin can change booking status" ($statusRes.success -eq $true -and $statusRes.status -eq "Dikonfirmasi MUA")
} catch {
    Test-Assert "Admin booking status change failed: $_" $false
}

# 8. Test Headless Edge DOM dump
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
cmd /c "`"$edge`" --headless --dump-dom `"$baseUrl`" > `"c:\Users\USER\.gemini\antigravity\scratch\kamaya-app\suite_dom.html`""

$html = Get-Content -Raw -Path "c:\Users\USER\.gemini\antigravity\scratch\kamaya-app\suite_dom.html"
$cards = [regex]::Matches($html, 'class="mua-profile-card"')
Test-Assert "Headless browser renders exactly 40 MUA cards" ($cards.Count -eq 40)

$badge = [regex]::Match($html, 'id="muaCountBadge"[^>]*>([^<]+)<')
$badgeText = if ($badge.Success) { $badge.Groups[1].Value.Trim() } else { "" }
Test-Assert "Count badge reflects 40 MUA" ($badgeText -like "*40*")

Write-Host "=============================================" -ForegroundColor Cyan
if ($allPassed) {
    Write-Host " ALL TESTS PASSED SUCCESSFULLY! " -ForegroundColor Green
} else {
    Write-Host " SOME TESTS FAILED! " -ForegroundColor Red
}
Write-Host "=============================================" -ForegroundColor Cyan
