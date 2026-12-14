@echo off
REM ==========================================================================
REM  rebuild.bat - Build lai TUNG service mot (tranh Docker het RAM gay loi
REM  "rpc error ... EOF"), roi chay toan bo he thong va seed du lieu mau.
REM
REM  Cach dung:
REM     rebuild.bat          build lai + chay he thong
REM     rebuild.bat reset    build lai + XOA du lieu mau cu va seed lai tu dau
REM
REM  Luu y: KHONG click chuot vao cua so cmd khi dang chay (cmd se tam dung).
REM         Neu lo click, bam Esc de chay tiep.
REM ==========================================================================
setlocal
cd /d "%~dp0"

echo.
echo ===== Kiem tra Docker =====
docker info >nul 2>&1
if errorlevel 1 (
    echo [LOI] Docker chua chay. Mo Docker Desktop, doi bao "Engine running" roi chay lai file nay.
    pause
    exit /b 1
)
echo [OK] Docker dang chay

REM Build TUNG service mot (khong build song song) -> it RAM, khong bi BuildKit crash
for %%S in (discovery-server api-gateway identity-service company-service job-service profile-service recruitment-details-service data-seeder front-candicate front-employer) do (
    echo.
    echo ===== Build %%S =====
    docker compose build %%S || docker compose build %%S || (
        echo.
        echo [LOI] Build %%S that bai 2 lan. Xem loi o tren roi chay lai rebuild.bat.
        echo       Cac service da build xong se duoc bo qua rat nhanh nho cache.
        pause
        exit /b 1
    )
)

if /i "%~1"=="reset" (
    echo.
    echo [!] Che do reset: du lieu mau cu se bi xoa va tao lai.
    set SEED_RESET=true
)

echo.
echo ===== Khoi dong he thong =====
docker compose up -d
if errorlevel 1 (
    echo [LOI] docker compose up that bai. Xem loi o tren.
    pause
    exit /b 1
)

echo.
echo ===== Doi data-seeder tao du lieu mau (thuong mat 1-3 phut) =====
docker logs -f data-seeder

echo.
echo ===== Doi cac service khoi dong xong (thuong 1-3 phut) =====
set /a TRIES=0
:wait_api
set /a TRIES+=1
set CODE=
for /f %%C in ('curl -s -o nul -w "%%{http_code}" "http://localhost:8080/api/company/list?search="') do set CODE=%%C
if "%CODE%"=="200" goto api_ready
if %TRIES% GEQ 60 (
    echo.
    echo [CANH BAO] Sau 5 phut API van chua san sang. Xem log: docker compose logs -f api-gateway
    goto api_done
)
<nul set /p "=."
ping -n 6 127.0.0.1 >nul
goto wait_api
:api_ready
echo.
echo [OK] He thong da san sang!
:api_done

echo.
echo ===== Trang thai =====
docker compose ps

echo.
echo ==========================================================================
echo  Trang ung vien       : http://localhost:5173
echo  Trang nha tuyen dung : http://localhost:5174
echo  API Gateway          : http://localhost:8080
echo  Eureka               : http://localhost:8761
echo.
echo  Tai khoan (mat khau 123456):
echo    employer1@example.com ... employer150@example.com
echo    candidate1@example.com ... candidate150@example.com
echo    Admin: admin@gmail.com / admin123
echo ==========================================================================
pause
endlocal
