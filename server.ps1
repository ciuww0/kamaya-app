# ========================================================
# KAMAYA REST API & HTTP SERVER
# Modern Kebaya & Beauty Harmony
# ========================================================

$port = 5500
$rootPath = "C:\Users\USER\.gemini\antigravity\scratch\kamaya-app"
$dataPath = Join-Path $rootPath "kamaya-data.json"

# In-memory storage of active Admin sessions (Server-side Token Store)
$global:ActiveAdminTokens = @{}

# Admin Credentials (Server-side Verification)
$ADMIN_USERNAME = "admin"
$ADMIN_PASSWORD = "kamaya2026"

# Load or Initialize Database
function Load-Database {
    if (Test-Path $dataPath) {
        try {
            $json = Get-Content -Path $dataPath -Raw -Encoding UTF8
            return ($json | ConvertFrom-Json)
        } catch {
            Write-Warning "Failed to parse kamaya-data.json: $_"
        }
    }
    return $null
}

function Save-Database($db) {
    try {
        $json = $db | ConvertTo-Json -Depth 10
        [System.IO.File]::WriteAllText($dataPath, $json, [System.Text.Encoding]::UTF8)
    } catch {
        Write-Warning "Failed to save database: $_"
    }
}

# Ensure Database Exists
$global:DB = Load-Database
if (-not $global:DB) {
    $global:DB = [PSCustomObject]@{
        modelPhoto = [PSCustomObject]@{
            url = "assets/softpink-model-1.jpg"
            label = "Signature Soft Pink (Default)"
        }
        banner = [PSCustomObject]@{
            badge = "✧ Selaras dalam Anggun ✧"
            title = "Temukan Keanggunan dalam <i>Setiap Perpaduan</i>"
            desc = "KAMAYA merupakan aplikasi rekomendasi dan inspirasi fashion kebaya yang membantu pengguna menemukan kombinasi kebaya, rok, dan makeup yang serasi. Aplikasi ini juga menyediakan informasi MUA terpercaya dan panduan mix and match yang dapat dipersonalisasi."
            btnPrimaryText = "Pilih MUA Sekarang"
            btnSecondaryText = "Coba Mix & Match"
        }
        kebayaGallery = @(
            [PSCustomObject]@{ id = "kg-1"; title = "Kebaya Kutubaru Brokat Soft Pink"; category = "Soft & Feminine"; img = "assets/softpink-model-1.jpg"; color = "Dusty Pink"; desc = "Potongan klasik dengan kutubaru modern selaras selendang satin." },
            [PSCustomObject]@{ id = "kg-2"; title = "Kebaya Encim Modern Sage Green"; category = "Fresh & Modern"; img = "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"; color = "Sage Green"; desc = "Bordir kerawang anggun dengan nuansa floral pastel lembut." },
            [PSCustomObject]@{ id = "kg-3"; title = "Kebaya Kartini Satin Maroon Bold"; category = "Bold & Luxury"; img = "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"; color = "Maroon"; desc = "Siluet ramping berkerah tinggi dengan payet mutiara emas." },
            [PSCustomObject]@{ id = "kg-4"; title = "Kebaya Bali Modern Lilac Lavender"; category = "Elegan Tradisional"; img = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"; color = "Lilac"; desc = "Dilengkapi obi prada senada yang mempertegas lekuk tubuh anggun." }
        )
        makeupInspirations = @(
            [PSCustomObject]@{ id = "mi-1"; title = "Soft Pink Glow Wisuda"; style = "Natural Fresh"; img = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"; lipstick = "Nude Rose / Peachy Pink"; kebayaPair = "Soft Pink & Dusty Rose" },
            [PSCustomObject]@{ id = "mi-2"; title = "Velvet Wine Bold Glam"; style = "Bold Elegance"; img = "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80"; lipstick = "Deep Maroon / Plum Wine"; kebayaPair = "Kebaya Maroon & Hitam" },
            [PSCustomObject]@{ id = "mi-3"; title = "Dewy Coral Lamaran Modern"; style = "Soft Glam"; img = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80"; lipstick = "Coral Nude Matte"; kebayaPair = "Sage Green & Champagne" },
            [PSCustomObject]@{ id = "mi-4"; title = "Tradisional Paes Ayu Jawani"; style = "Tradisional Anggun"; img = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"; lipstick = "Classic Red / Terracotta"; kebayaPair = "Kutubaru Klasik & Kebaya Adat" }
        )
        muas = @()
        products = @()
        bookings = @()
        feedbacks = @()
    }
    Save-Database $global:DB
}

# MIME Types Dictionary
$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff2"= "font/woff2"
    ".woff" = "font/woff"
    ".ttf"  = "font/ttf"
}

# Start HTTP Listener
$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$port/"
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
} catch {
    Write-Error "Failed to start listener on $prefix : $_"
    exit 1
}

Write-Output "KAMAYA Server with Auth & REST API running at $prefix"

function Send-JsonResponse($response, $statusCode, $object) {
    try {
        $response.StatusCode = $statusCode
        $response.ContentType = "application/json; charset=utf-8"
        $response.AddHeader("Access-Control-Allow-Origin", "*")
        $response.AddHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
        $response.AddHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        
        $json = $object | ConvertTo-Json -Depth 10
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
        $response.OutputStream.Close()
    } catch {}
}

# Helper to verify Admin Token
function Test-IsAdminAuthorized($request) {
    $auth = $request.Headers["Authorization"]
    if (-not $auth) { return $false }
    if ($auth -match "Bearer\s+(.+)") {
        $token = $matches[1].Trim()
        return $global:ActiveAdminTokens.ContainsKey($token)
    }
    return $false
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        # Handle CORS Preflight
        if ($request.HttpMethod -eq "OPTIONS") {
            $response.StatusCode = 204
            $response.AddHeader("Access-Control-Allow-Origin", "*")
            $response.AddHeader("Access-Control-Allow-Headers", "Content-Type, Authorization")
            $response.AddHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
            $response.OutputStream.Close()
            continue
        }

        $urlPath = $request.Url.LocalPath.TrimStart('/')
        
        # ========================================================
        # REST API ROUTING
        # ========================================================
        if ($urlPath.StartsWith("api/")) {
            $rawBody = ""
            if ($request.HasEntityBody) {
                $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
                $rawBody = $reader.ReadToEnd()
            }
            $body = $null
            if (-not [string]::IsNullOrWhiteSpace($rawBody)) {
                try { $body = $rawBody | ConvertFrom-Json } catch {}
            }

            # 1. AUTH: Login Endpoint (POST /api/login)
            if ($urlPath -eq "api/login" -and $request.HttpMethod -eq "POST") {
                if ($body -and $body.username -eq $ADMIN_USERNAME -and $body.password -eq $ADMIN_PASSWORD) {
                    $token = "kmy_adm_" + [System.Guid]::NewGuid().ToString("N")
                    $global:ActiveAdminTokens[$token] = @{
                        username = $ADMIN_USERNAME
                        role = "owner_admin"
                        loginAt = (Get-Date).ToString("o")
                    }

                    Send-JsonResponse $response 200 @{
                        success = $true
                        token = $token
                        role = "owner_admin"
                        username = $ADMIN_USERNAME
                        message = "Login admin berhasil. Selamat datang di Dashboard Pemilik Aplikasi KAMAYA."
                    }
                } else {
                    Send-JsonResponse $response 401 @{
                        success = $false
                        error = "Kredensial tidak valid. Username atau password admin salah."
                    }
                }
                continue
            }

            # 2. AUTH: Logout Endpoint (POST /api/logout)
            if ($urlPath -eq "api/logout" -and $request.HttpMethod -eq "POST") {
                $auth = $request.Headers["Authorization"]
                if ($auth -match "Bearer\s+(.+)") {
                    $token = $matches[1].Trim()
                    $global:ActiveAdminTokens.Remove($token)
                }
                Send-JsonResponse $response 200 @{
                    success = $true
                    message = "Sesi admin berhasil diakhiri."
                }
                continue
            }

            # 3. AUTH: Check Session (GET /api/auth-check)
            if ($urlPath -eq "api/auth-check" -and $request.HttpMethod -eq "GET") {
                if (Test-IsAdminAuthorized $request) {
                    Send-JsonResponse $response 200 @{
                        authorized = $true
                        role = "owner_admin"
                    }
                } else {
                    Send-JsonResponse $response 401 @{
                        authorized = $false
                        error = "Sesi admin tidak valid atau telah kedaluwarsa."
                    }
                }
                continue
            }

            # 4. PUBLIC: Get Public Data (GET /api/public-data)
            if ($urlPath -eq "api/public-data" -and $request.HttpMethod -eq "GET") {
                $global:DB = Load-Database
                Send-JsonResponse $response 200 @{
                    modelPhoto = $global:DB.modelPhoto
                    banner = $global:DB.banner
                    kebayaGallery = $global:DB.kebayaGallery
                    makeupInspirations = $global:DB.makeupInspirations
                    muas = $global:DB.muas
                    products = $global:DB.products
                }
                continue
            }

            # 5. PUBLIC: Submit Customer Booking (POST /api/bookings)
            if ($urlPath -eq "api/bookings" -and $request.HttpMethod -eq "POST") {
                if ($body -and $body.clientName -and $body.clientPhone) {
                    $global:DB = Load-Database
                    $bookingsList = New-Object System.Collections.ArrayList
                    if ($global:DB.bookings) {
                        foreach ($b in $global:DB.bookings) { if ($b) { [void]$bookingsList.Add($b) } }
                    }
                    
                    # Ensure status and date
                    $body | Add-Member -MemberType NoteProperty -Name "status" -Value "Menunggu Konfirmasi MUA" -Force
                    $createdDate = (Get-Date).ToString("yyyy-MM-dd HH:mm")
                    $body | Add-Member -MemberType NoteProperty -Name "createdAt" -Value $createdDate -Force

                    $bookingsList.Insert(0, $body)
                    $global:DB.bookings = $bookingsList
                    Save-Database $global:DB

                    Send-JsonResponse $response 201 @{
                        success = $true
                        bookingId = $body.id
                        status = "Menunggu Konfirmasi MUA"
                        message = "Permintaan pemesanan berhasil dikirim ke server. Status: Menunggu Konfirmasi MUA."
                    }
                } else {
                    Send-JsonResponse $response 400 @{
                        success = $false
                        error = "Data nama dan nomor kontak pemesan wajib diisi."
                    }
                }
                continue
            }

            # 6. PUBLIC: Submit Feedback (POST /api/feedbacks)
            if ($urlPath -eq "api/feedbacks" -and $request.HttpMethod -eq "POST") {
                if ($body -and $body.message) {
                    $global:DB = Load-Database
                    $feedbacksList = New-Object System.Collections.ArrayList
                    if ($global:DB.feedbacks) {
                        foreach ($f in $global:DB.feedbacks) { if ($f) { [void]$feedbacksList.Add($f) } }
                    }

                    $fbId = "fb-" + [System.DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
                    $body | Add-Member -MemberType NoteProperty -Name "id" -Value $fbId -Force
                    $body | Add-Member -MemberType NoteProperty -Name "reviewed" -Value $false -Force
                    $fbDate = (Get-Date).ToString("yyyy-MM-dd")
                    $body | Add-Member -MemberType NoteProperty -Name "date" -Value $fbDate -Force

                    $feedbacksList.Insert(0, $body)
                    $global:DB.feedbacks = $feedbacksList
                    Save-Database $global:DB

                    Send-JsonResponse $response 201 @{
                        success = $true
                        message = "Kritik & saran berhasil dikirim ke server."
                    }
                } else {
                    Send-JsonResponse $response 400 @{
                        success = $false
                        error = "Pesan kritik & saran tidak boleh kosong."
                    }
                }
                continue
            }

            # ========================================================
            # STRICT SERVER-SIDE AUTHORIZATION CHECK FOR ALL ADMIN APIS
            # ========================================================
            if ($urlPath.StartsWith("api/admin/")) {
                if (-not (Test-IsAdminAuthorized $request)) {
                    Send-JsonResponse $response 403 @{
                        success = $false
                        error = "AKSES DITOLAK: Anda harus login sebagai Admin / Pemilik Aplikasi untuk melakukan aksi ini. Sesi tidak ditemukan atau kedaluwarsa."
                    }
                    continue
                }

                # A. Mengelola Gambar: Model Photo & Banner
                if ($urlPath -eq "api/admin/model-photo" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $global:DB.modelPhoto.url = $body.url
                    if ($body.label) { $global:DB.modelPhoto.label = $body.label }
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; modelPhoto = $global:DB.modelPhoto }
                    continue
                }

                if ($urlPath -eq "api/admin/banner" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    if ($body.title) { $global:DB.banner.title = $body.title }
                    if ($body.badge) { $global:DB.banner.badge = $body.badge }
                    if ($body.desc) { $global:DB.banner.desc = $body.desc }
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; banner = $global:DB.banner }
                    continue
                }

                # A. Mengelola Gambar: Galeri Kebaya
                if ($urlPath -eq "api/admin/gallery-kebaya" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $list = New-Object System.Collections.ArrayList
                    if ($global:DB.kebayaGallery) {
                        foreach ($kg in $global:DB.kebayaGallery) { if ($kg) { [void]$list.Add($kg) } }
                    }
                    $newImg = [PSCustomObject]@{
                        id = "kg-" + [System.DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
                        title = $body.title
                        category = $body.category
                        img = $body.img
                        color = $body.color
                        desc = $body.desc
                    }
                    $list.Insert(0, $newImg)
                    $global:DB.kebayaGallery = $list
                    Save-Database $global:DB
                    Send-JsonResponse $response 201 @{ success = $true; item = $newImg }
                    continue
                }

                if ($urlPath -eq "api/admin/gallery-kebaya" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    $global:DB.kebayaGallery = @($global:DB.kebayaGallery | Where-Object { $_.id -ne $idToDelete })
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; message = "Gambar kebaya berhasil dihapus." }
                    continue
                }

                # A. Mengelola Gambar: Inspirasi Makeup
                if ($urlPath -eq "api/admin/makeup-inspiration" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $list = New-Object System.Collections.ArrayList
                    if ($global:DB.makeupInspirations) {
                        foreach ($mi in $global:DB.makeupInspirations) { if ($mi) { [void]$list.Add($mi) } }
                    }
                    $newInsp = [PSCustomObject]@{
                        id = "mi-" + [System.DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
                        title = $body.title
                        style = $body.style
                        img = $body.img
                        lipstick = $body.lipstick
                        kebayaPair = $body.kebayaPair
                    }
                    $list.Insert(0, $newInsp)
                    $global:DB.makeupInspirations = $list
                    Save-Database $global:DB
                    Send-JsonResponse $response 201 @{ success = $true; item = $newInsp }
                    continue
                }

                if ($urlPath -eq "api/admin/makeup-inspiration" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    $global:DB.makeupInspirations = @($global:DB.makeupInspirations | Where-Object { $_.id -ne $idToDelete })
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; message = "Gambar inspirasi makeup berhasil dihapus." }
                    continue
                }

                # B. Mengelola Data MUA (POST & DELETE)
                if ($urlPath -eq "api/admin/muas" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $muasList = New-Object System.Collections.ArrayList
                    if ($global:DB.muas) {
                        foreach ($m in $global:DB.muas) { if ($m) { [void]$muasList.Add($m) } }
                    }
                    
                    $existingIndex = -1
                    for ($k = 0; $k -lt $muasList.Count; $k++) {
                        if ($muasList[$k].id -eq $body.id) {
                            $existingIndex = $k
                            break
                        }
                    }
                    
                    if ($existingIndex -ge 0) {
                        $muasList[$existingIndex] = $body
                    } else {
                        if (-not $body.id) {
                            $body | Add-Member -MemberType NoteProperty -Name "id" -Value ("mua-custom-" + [System.DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()) -Force
                        }
                        $muasList.Insert(0, $body)
                    }
                    $global:DB.muas = $muasList
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; mua = $body }
                    continue
                }

                if ($urlPath -eq "api/admin/muas" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    if ($global:DB.muas) {
                        $global:DB.muas = @($global:DB.muas | Where-Object { $_.id -ne $idToDelete })
                        Save-Database $global:DB
                    }
                    Send-JsonResponse $response 200 @{ success = $true; message = "Data MUA berhasil dihapus dari database." }
                    continue
                }

                # B. Mengelola Portofolio MUA (POST)
                if ($urlPath -eq "api/admin/mua-portfolio" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    if ($global:DB.muas -and $body.id) {
                        $target = $global:DB.muas | Where-Object { $_.id -eq $body.id } | Select-Object -First 1
                        if ($target) {
                            if (-not $target.portfolios) { $target | Add-Member -MemberType NoteProperty -Name "portfolios" -Value ([PSCustomObject]@{}) -Force }
                            if ($body.bold) { $target.portfolios.bold = $body.bold }
                            if ($body.soft) { $target.portfolios.soft = $body.soft }
                            if ($body.tradisional) { $target.portfolios.tradisional = $body.tradisional }
                            Save-Database $global:DB
                            Send-JsonResponse $response 200 @{ success = $true; portfolios = $target.portfolios }
                            continue
                        }
                    }
                    Send-JsonResponse $response 200 @{ success = $true; message = "Portofolio tersimpan." }
                    continue
                }

                # C. Mengelola Data Produk Rok & Kebaya (POST & DELETE)
                if ($urlPath -eq "api/admin/products" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $prodList = New-Object System.Collections.ArrayList
                    if ($global:DB.products) {
                        foreach ($p in $global:DB.products) { if ($p) { [void]$prodList.Add($p) } }
                    }
                    
                    $existingIndex = -1
                    for ($k = 0; $k -lt $prodList.Count; $k++) {
                        if ($prodList[$k].id -eq $body.id) {
                            $existingIndex = $k
                            break
                        }
                    }
                    
                    if ($existingIndex -ge 0) {
                        $prodList[$existingIndex] = $body
                    } else {
                        if (-not $body.id) {
                            $body | Add-Member -MemberType NoteProperty -Name "id" -Value ("mprod-custom-" + [System.DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()) -Force
                        }
                        $prodList.Insert(0, $body)
                    }
                    $global:DB.products = $prodList
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; product = $body }
                    continue
                }

                if ($urlPath -eq "api/admin/products" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    if ($global:DB.products) {
                        $global:DB.products = @($global:DB.products | Where-Object { $_.id -ne $idToDelete })
                        Save-Database $global:DB
                    }
                    Send-JsonResponse $response 200 @{ success = $true; message = "Produk berhasil dihapus dari database." }
                    continue
                }

                # D. Mengelola Pemesanan: Ubah Status & Hapus
                if ($urlPath -eq "api/admin/booking-status" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $target = $global:DB.bookings | Where-Object { $_.id -eq $body.id } | Select-Object -First 1
                    if ($target) {
                        $target.status = $body.status
                        Save-Database $global:DB
                        Send-JsonResponse $response 200 @{ success = $true; status = $body.status }
                    } else {
                        Send-JsonResponse $response 404 @{ success = $false; error = "Pesanan tidak ditemukan." }
                    }
                    continue
                }

                if ($urlPath -eq "api/admin/booking" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    $global:DB.bookings = @($global:DB.bookings | Where-Object { $_.id -ne $idToDelete })
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; message = "Pesanan berhasil dihapus." }
                    continue
                }

                # E. Mengelola Kritik & Saran
                if ($urlPath -eq "api/admin/feedback-review" -and $request.HttpMethod -eq "POST") {
                    $global:DB = Load-Database
                    $target = $global:DB.feedbacks | Where-Object { $_.id -eq $body.id } | Select-Object -First 1
                    if ($target) {
                        $target.reviewed = $body.reviewed
                        Save-Database $global:DB
                        Send-JsonResponse $response 200 @{ success = $true; reviewed = $body.reviewed }
                    } else {
                        Send-JsonResponse $response 404 @{ success = $false; error = "Masukan tidak ditemukan." }
                    }
                    continue
                }

                if ($urlPath -eq "api/admin/feedback" -and $request.HttpMethod -eq "DELETE") {
                    $global:DB = Load-Database
                    $idToDelete = $request.QueryString["id"]
                    $global:DB.feedbacks = @($global:DB.feedbacks | Where-Object { $_.id -ne $idToDelete })
                    Save-Database $global:DB
                    Send-JsonResponse $response 200 @{ success = $true; message = "Masukan berhasil dihapus." }
                    continue
                }

                # Get all database for admin (GET /api/admin/data)
                if ($urlPath -eq "api/admin/data" -and $request.HttpMethod -eq "GET") {
                    $global:DB = Load-Database
                    Send-JsonResponse $response 200 $global:DB
                    continue
                }
            }
        }

        # ========================================================
        # STATIC FILE SERVING
        # ========================================================
        if ([string]::IsNullOrEmpty($urlPath) -or $urlPath -eq "/") {
            $urlPath = "index.html"
        }

        $filePath = Join-Path $rootPath $urlPath

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $response.ContentType = $mime
            
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found - KAMAYA")
            $response.OutputStream.Write($msg, 0, $msg.Length)
        }
        $response.OutputStream.Close()
    } catch {
        Write-Warning "Server exception: $_"
        try {
            $response.StatusCode = 500
            $response.OutputStream.Close()
        } catch {}
    }
}
