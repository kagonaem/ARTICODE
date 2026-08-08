document.addEventListener('DOMContentLoaded', () => {
    const mount = document.getElementById('footer-inc');
    if (!mount) return;
    mount.innerHTML = `
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="index.html" class="brand">&lt;CODE<span class="dot">.</span>ARTI&gt;</a>
        <p>أكاديمية تقنية عربية بتحوّل شغفك بالتكنولوجيا لمهارة حقيقية تفتحلك باب سوق الشغل.</p>
        <div class="social-row">
          <a href="https://www.facebook.com/profile.php?id=61591935203092&locale=ar_AR" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="https://www.instagram.com/arti_code_1/" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="https://www.linkedin.com/in/ayman-naem-474997354" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
        </div>
      </div>
      <div>
        <h4>الصفحات</h4>
        <ul>
          <li><a href="index.html">الرئيسية</a></li>
          <li><a href="courses.html">الكورسات</a></li>
          <li><a href="portfolio.html">أعمالنا</a></li>
          <li><a href="about.html">من نحن</a></li>
        </ul>
      </div>
      <div>
        <h4>المسارات</h4>
        <ul>
          <li><a href="courses.html">تطوير الويب</a></li>
          <li><a href="courses.html">تطبيقات الموبايل</a></li>
          <li><a href="courses.html">التصميم الجرافيكي</a></li>
          <li><a href="courses.html">الذكاء الاصطناعي</a></li>
        </ul>
      </div>
      <div>
        <h4>تواصل</h4>
        <ul>
          <li><a href="tel:+201067540079">201067540079+</a></li>
          <li><a href="mailto:aymannaem69@gmail.com">aymannaem69@gmail.com</a></li>
          <li><a href="contact.html">صفحة التواصل</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 ARTICODE. جميع الحقوق محفوظة.</span>
      <span>Built with &lt;/&gt; and cyan light.</span>
    </div>
  </div>`;

    // active nav link based on current page
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === path) a.classList.add('active');
        else a.classList.remove('active');
    });
});