$(document).ready(function() {
    // 初始化轮播图
    var carousel = new bootstrap.Carousel($('#mainCarousel')[0], {
        interval: 3000,  // 自动切换间隔（3秒）
        wrap: true,      // 循环播放
        keyboard: true,  // 键盘控制
        pause: 'hover'   // 鼠标悬停时暂停
    });

    // 自定义上一个按钮点击事件
    $('.carousel-control-prev').on('click', function() {
        carousel.prev();
    });

    // 自定义下一个按钮点击事件
    $('.carousel-control-next').on('click', function() {
        carousel.next();
    });

    // 三级下拉菜单功能（移动端）
    $('.dropdown-submenu > a').on('click', function(e) {
        // 在移动端点击时切换子菜单
        if ($(window).width() < 992) {
            e.preventDefault();
            e.stopPropagation();
            
            var $submenu = $(this).next('.dropdown-menu');
            
            // 关闭其他打开的子菜单
            $('.dropdown-submenu .dropdown-menu').not($submenu).slideUp(200);
            
            // 切换当前子菜单
            $submenu.slideToggle(200);
        }
    });

    // 桌面端三级菜单悬停效果
    $('.dropdown-submenu').hover(
        function() {
            if ($(window).width() >= 992) {
                $(this).children('.dropdown-menu').stop(true, true).fadeIn(200);
            }
        },
        function() {
            if ($(window).width() >= 992) {
                $(this).children('.dropdown-menu').stop(true, true).fadeOut(200);
            }
        }
    );

    // 搜索功能
    $('.search-wrapper button').on('click', function() {
        var searchValue = $('.search-wrapper input').val();
        if (searchValue.trim() !== '') {
            console.log('搜索内容：', searchValue);
            alert('搜索：' + searchValue);
        }
    });

    // 搜索框回车事件
    $('.search-wrapper input').on('keypress', function(e) {
        if (e.which === 13) {
            $('.search-wrapper button').click();
        }
    });

    // 导航栏激活状态
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-nav .nav-link').removeClass('active');
        $(this).addClass('active');
    });

    // 窗口大小改变时重新初始化
    $(window).on('resize', function() {
        if ($(window).width() >= 992) {
            // 桌面端：隐藏所有移动端展开的子菜单
            $('.dropdown-submenu .dropdown-menu').removeAttr('style');
        }
    });

    // 点击外部关闭下拉菜单
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.dropdown').length) {
            $('.dropdown-menu').removeClass('show');
        }
    });
});
