const projectViews = {
	new: {
		title: "المشاريع الجديدة",
		description: "إعداد المشاريع المقترحة قبل مرحلة الدراسة والاعتماد.",
		html: `
			<div class="budget-grid">
				<section class="budget-card">
					<h3>مركز الخدمات البلدية</h3>
					<p>إنشاء مبنى متعدد الخدمات مع ساحات انتظار ومرافق مساندة.</p>
					<div class="budget-meta">
						<span class="meta-chip">القطاع: إنشائي</span>
						<span class="meta-chip">التكلفة: 18.4 مليون</span>
						<span class="meta-chip">الأولوية: عالية</span>
					</div>
				</section>
				<section class="budget-card">
					<h3>تطوير البنية الرقمية</h3>
					<p>ترقية الأنظمة الداخلية، الربط مع قواعد البيانات، وتحسين أمن الوصول.</p>
					<div class="budget-meta">
						<span class="meta-chip">القطاع: تقني</span>
						<span class="meta-chip">التكلفة: 6.2 مليون</span>
						<span class="meta-chip">الأولوية: متوسطة</span>
					</div>
				</section>
			</div>
		`
	},
	approved: {
		title: "المشاريع المعتمدة",
		description: "المشاريع التي اكتملت دراستها وتم اعتمادها ضمن الخطة المالية.",
		html: `
			<table class="budget-table">
				<thead>
					<tr>
						<th>المشروع</th>
						<th>الاعتماد</th>
						<th>الحالة</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>تأهيل المرافق العامة</td>
						<td>12.7 مليون</td>
						<td>جاهز للطرح</td>
					</tr>
					<tr>
						<td>توسعة شبكة الطرق الداخلية</td>
						<td>22.3 مليون</td>
						<td>معتمد</td>
					</tr>
				</tbody>
			</table>
		`
	},
	maintenance: {
		title: "الصيانة الجذرية",
		description: "الأعمال ذات الأولوية لمعالجة الأصول المتقادمة ورفع كفاءة التشغيل.",
		html: `
			<div class="budget-grid">
				<section class="budget-card">
					<h3>محطات التكييف المركزية</h3>
					<p>استبدال الوحدات القديمة وتحسين كفاءة الاستهلاك.</p>
					<ul>
						<li>العمر التشغيلي الحالي تجاوز 15 سنة</li>
						<li>الوفر المتوقع في الطاقة 18%</li>
					</ul>
				</section>
				<section class="budget-card">
					<h3>شبكة المياه الداخلية</h3>
					<p>إعادة تأهيل الشبكة للحد من الفاقد وتحسين الاستدامة.</p>
					<ul>
						<li>انخفاض الأعطال المتكررة</li>
						<li>رفع كفاءة التوزيع في المواقع الحرجة</li>
					</ul>
				</section>
			</div>
		`
	},
	summary: {
		title: "إجمالي الميزانية",
		description: "ملخص سريع لتوزيع المبالغ المقترحة حسب المسار.",
		html: `
			<div class="summary-grid">
				<section class="summary-card">
					<h3>المشاريع الجديدة</h3>
					<div class="summary-value">24.6M</div>
					<p>إجمالي مبدئي للمشاريع المقترحة.</p>
				</section>
				<section class="summary-card">
					<h3>المشاريع المعتمدة</h3>
					<div class="summary-value">35.0M</div>
					<p>مبالغ معتمدة وقابلة للتنفيذ.</p>
				</section>
				<section class="summary-card">
					<h3>الصيانة الجذرية</h3>
					<div class="summary-value">9.8M</div>
					<p>احتياجات معالجة الأصول والبنية التحتية.</p>
				</section>
			</div>
		`
	}
};

document.addEventListener("DOMContentLoaded", () => {
	const navItems = Array.from(document.querySelectorAll(".nav-item"));
	const viewContainer = document.getElementById("viewContainer");
	const addProjectButton = document.getElementById("addProjectBtn");

	if (!navItems.length || !viewContainer || !addProjectButton) {
		return;
	}

	const renderView = (viewName) => {
		const view = projectViews[viewName] ?? projectViews.new;

		navItems.forEach((item) => {
			const isActive = item.dataset.view === viewName;
			item.classList.toggle("active", isActive);
			item.setAttribute("aria-selected", String(isActive));
		});

		viewContainer.innerHTML = `
			<div class="view-heading">
				<div>
					<h2>${view.title}</h2>
					<p>${view.description}</p>
				</div>
				<span class="meta-chip">عرض تجريبي</span>
			</div>
			${view.html}
		`;
	};

	navItems.forEach((item) => {
		item.addEventListener("click", () => {
			renderView(item.dataset.view);
		});
	});

	addProjectButton.addEventListener("click", () => {
		renderView("new");
		viewContainer.insertAdjacentHTML(
			"beforeend",
			`<section class="budget-card" style="margin-top: 18px;">
				<h3>نموذج مشروع جديد</h3>
				<p>تم تجهيز بطاقة أولية لإضافة مشروع جديد ويمكن ربطها لاحقًا بنموذج إدخال فعلي.</p>
				<div class="budget-meta">
					<span class="meta-chip">الحالة: مسودة</span>
					<span class="meta-chip">المستخدم: تجريبي</span>
				</div>
			</section>`
		);
	});

	renderView("new");
});