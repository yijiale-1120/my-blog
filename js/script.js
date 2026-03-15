// ===== 暗色模式切换功能 =====
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 检查本地存储的主题偏好
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// 主题切换按钮点击事件
themeToggle.addEventListener('click', function () {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// 更新主题图标
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===== 阅读更多按钮功能 =====
const readMoreButtons = document.querySelectorAll('.read-more-btn');

readMoreButtons.forEach(button => {
    button.addEventListener('click', function () {
        const articleTitle = this.getAttribute('data-title');
        alert(`即将打开文章：${articleTitle}\n\n（此功能为模拟，后续可扩展为实际的文章详情页）`);

        // 后续可以在这里添加跳转到文章详情页的逻辑
        // window.location.href = `/article/${articleId}`;
    });
});

// ===== 分类列表点击功能 =====
const categoryLinks = document.querySelectorAll('.category-link');

categoryLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); // 阻止默认跳转行为

        const categoryName = this.getAttribute('data-category');
        console.log(`点击了分类：${categoryName}`);

        // 添加视觉反馈
        this.style.backgroundColor = 'rgba(74, 111, 165, 0.2)';
        setTimeout(() => {
            this.style.backgroundColor = '';
        }, 300);

        // 后续可以在这里添加筛选文章的功能
        // filterArticlesByCategory(categoryName);
    });
});

// ===== 导航链接高亮功能 =====
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        // 移除所有活动状态
        navLinks.forEach(l => l.classList.remove('active'));

        // 添加当前链接的活动状态
        this.classList.add('active');

        // 后续可以在这里添加页面跳转逻辑
        const linkText = this.textContent;
        console.log(`导航到：${linkText}`);
    });
});

// ===== 图片加载错误处理 =====
const images = document.querySelectorAll('img');

images.forEach(img => {
    img.addEventListener('error', function () {
        // 如果图片加载失败，使用占位图
        this.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
    });
});

// ===== 平滑滚动（可选功能） =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== 控制台欢迎信息 =====
console.log('%c欢迎访问土木生的前端笔记！', 'color: #4a6fa5; font-size: 16px; font-weight: bold;');
console.log('%c这是一个使用 HTML、CSS 和 JavaScript 构建的个人博客首页。', 'color: #666; font-size: 12px;');
