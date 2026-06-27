from pathlib import Path

from fastapi import APIRouter, Form, Request
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates

BASE_DIR = Path(__file__).resolve().parent.parent
TEMPLATES_DIR = BASE_DIR / "app" / "templates"

router = APIRouter()
templates = Jinja2Templates(directory=str(TEMPLATES_DIR))


@router.get("/", response_class=HTMLResponse)
async def home(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        request=request,
        name="login.html",
        context={
            "page_title": "تسجيل الدخول",
            "app_name": "ميزانية المشاريع الإنشائية والصيانة",
        },
    )


@router.get("/login", response_class=HTMLResponse)
async def login_page(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        request=request,
        name="login.html",
        context={
            "page_title": "تسجيل الدخول",
            "app_name": "ميزانية المشاريع الإنشائية والصيانة",
        },
    )


@router.post("/login")
async def login_submit(
    username: str = Form(...),
    password: str = Form(...),
) -> RedirectResponse:
    if username.strip() and password.strip():
        return RedirectResponse(url="/dashboard", status_code=303)

    return RedirectResponse(url="/login", status_code=303)


@router.get("/dashboard", response_class=HTMLResponse)
async def dashboard(request: Request) -> HTMLResponse:
    companies = [
        "شركة هاجر",
        "شركة الأفق",
        "شركة البناء الحديث",
        "شركة الصيانة المتقدمة",
    ]
    fiscal_years = ["2025/2026", "2024/2025", "2023/2024"]

    return templates.TemplateResponse(
        request=request,
        name="dashboard.html",
        context={
            "page_title": "اللوحة الرئيسية",
            "app_name": "ميزانية المشاريع الإنشائية والصيانة",
            "companies": companies,
            "fiscal_years": fiscal_years,
            "selected_company": companies[0],
            "selected_year": fiscal_years[0],
        },
    )


@router.get("/dashboard/proposal", response_class=HTMLResponse)
@router.get("/dashboard/budget-project", response_class=HTMLResponse)
async def proposal_page(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        request=request,
        name="budget-project.html",
        context={
            "page_title": "مشروع الميزانية",
            "app_name": "ميزانية المشاريع الإنشائية والصيانة",
        },
    )