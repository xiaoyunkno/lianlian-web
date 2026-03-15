document.addEventListener('DOMContentLoaded', function() {
    // 轮播图功能
    setupSlider();
    
    // 产品分类切换
    setupCategoryTabs();
    
    // 产品数量控制
    setupQuantityControl();
    
    // 加入购物车按钮
    setupCartButtons();
    
    // 购物车系统
    setupCartSystem();
    
    // 产品筛选功能（如果在产品页）
    if (document.querySelector('.filter')) {
        setupProductFilters();
    }
    
    // 分页功能（如果在产品页）
    if (document.querySelector('.pagination')) {
        setupPagination();
    }
    
    // 产品详情页面加载（如果在详情页）
    if (document.querySelector('.product-detail')) {
        loadProductDetail();
    }
    
    // 添加商品图片点击事件
    setupProductImageLinks();
    // 初始化移动端菜单
    setupMobileMenu();
});

/**
 * 移动端菜单功能
 */
function setupMobileMenu() {
    // 检查是否在移动端视图
    const isMobile = window.innerWidth <= 640;
    const nav = document.querySelector('.nav');
    
    if (!nav || !isMobile) return;
    
    // 检查是否已经有菜单按钮
    if (document.querySelector('.menu-toggle')) return;
    
    // 创建菜单按钮
    const menuToggle = document.createElement('div');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const navUl = nav.querySelector('ul');
    nav.insertBefore(menuToggle, navUl);
    
    // 添加点击事件
    menuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navUl.classList.toggle('show');
    });
    
    // 点击链接后关闭菜单
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navUl.classList.remove('show');
      });
    });
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav') && navUl.classList.contains('show')) {
        menuToggle.classList.remove('active');
        navUl.classList.remove('show');
      }
    });
    
    // 窗口大小改变时重新检查
    window.addEventListener('resize', function() {
      if (window.innerWidth > 640) {
        if (navUl.classList.contains('show')) {
          menuToggle.classList.remove('active');
          navUl.classList.remove('show');
        }
      }
    });
  }

// 为产品图片添加点击事件，使其可以点击进入详情页
function setupProductImageLinks() {
    // 获取所有产品卡片中的图片容器
    const productImgs = document.querySelectorAll('.product-card .product-img');
    
    productImgs.forEach(imgContainer => {
        // 获取父元素（产品卡片）
        const productCard = imgContainer.closest('.product-card');
        
        // 如果找到了产品卡片
        if (productCard) {
            // 获取"查看详情"链接的href
            const detailLink = productCard.querySelector('.btn-sm[href]');
            
            if (detailLink) {
                // 获取详情页链接
                const detailUrl = detailLink.getAttribute('href');
                
                // 将图片容器包装为可点击状态
                imgContainer.style.cursor = 'pointer';
                
                // 添加点击事件
                imgContainer.addEventListener('click', function() {
                    window.location.href = detailUrl;
                });
            }
        }
    });
}

// 轮播图功能
function setupSlider() {
    const sliderItems = document.querySelectorAll('.slider-item');
    const dots = document.querySelectorAll('.slider-dots span');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (sliderItems.length === 0) return;
    
    let currentIndex = 0;
    const intervalTime = 5000; // 5秒切换一次
    
    // 初始化第一个轮播项
    updateSlider();
    
    // 设置定时器自动轮播
    let slideInterval = setInterval(nextSlide, intervalTime);
    
    // 点击小圆点切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            currentIndex = index;
            updateSlider();
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    });
    
    // 添加左右箭头点击事件
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % sliderItems.length;
        updateSlider();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + sliderItems.length) % sliderItems.length;
        updateSlider();
    }
    
    function updateSlider() {
        // 移除所有active类
        sliderItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // 为当前索引添加active类
        sliderItems[currentIndex].classList.add('active');
        dots[currentIndex].classList.add('active');
    }
}

// 产品分类切换
function setupCategoryTabs() {
    const categoryTabs = document.querySelectorAll('.category-tabs a');
    const productCards = document.querySelectorAll('.product-card');
    
    if (categoryTabs.length === 0) return;
    
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            categoryTabs.forEach(t => t.classList.remove('active'));
            
            // 为当前标签添加active类
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // 显示或隐藏产品卡片
            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 产品数量控制
function setupQuantityControl() {
    const decreaseBtn = document.querySelector('.btn-decrease');
    const increaseBtn = document.querySelector('.btn-increase');
    const quantityInput = document.querySelector('.quantity-input');
    
    if (!decreaseBtn || !increaseBtn || !quantityInput) return;
    
    decreaseBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value, 10);
        value = value > 1 ? value - 1 : 1;
        quantityInput.value = value;
    });
    
    increaseBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value, 10);
        value++;
        quantityInput.value = value;
    });
    
    quantityInput.addEventListener('change', function() {
        let value = parseInt(this.value, 10);
        
        if (isNaN(value) || value < 1) {
            this.value = 1;
        }
    });
}

// 显示自动消失的提示消息
function showToast(message) {
    // 创建提示元素
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // 添加样式
    toast.style.position = 'fixed';
    toast.style.top = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = 'rgba(141, 198, 63, 0.9)';
    toast.style.color = '#fff';
    toast.style.padding = '10px 20px';
    toast.style.borderRadius = '4px';
    toast.style.zIndex = '1000';
    toast.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
    
    // 添加到页面
    document.body.appendChild(toast);
    
    // 2秒后自动消失
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s ease';
        
        // 完全消失后移除元素
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 500);
    }, 2000);
}

// 添加商品到购物车
function addToCart(product) {
    // 从本地存储获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    // 检查商品是否已在购物车中
    const existingItemIndex = cartItems.findIndex(item => item.name === product.name);
    
    if (existingItemIndex !== -1) {
        // 如果商品已存在，增加数量
        cartItems[existingItemIndex].quantity += product.quantity;
    } else {
        // 如果是新商品，添加到购物车
        cartItems.push(product);
    }
    
    // 保存到本地存储
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // 更新购物车UI
    updateCartCount();
    
    // 如果购物车弹出层是打开的，更新显示
    const cartPopup = document.querySelector('.cart-popup');
    if (cartPopup && cartPopup.classList.contains('active')) {
        renderCartItems();
    }
}

// 加入购物车按钮
function setupCartButtons() {
    const cartButtons = document.querySelectorAll('.btn-cart');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 获取产品信息
            const productCard = this.closest('.product-card') || this.closest('.product-detail');
            
            // 修复问题1: 正确获取产品名称
            let productName;
            if (productCard.closest('.product-detail')) {
                // 在产品详情页面
                productName = document.querySelector('.product-title').textContent;
            } else {
                // 在产品列表页面
                productName = productCard.querySelector('h3').textContent;
            }
            
            // 获取产品价格
            let productPrice;
            if (productCard.closest('.product-detail')) {
                productPrice = document.querySelector('.product-price').textContent;
            } else {
                productPrice = productCard.querySelector('.price').textContent;
            }
            
            // 获取产品图片
            let productImage = '';
            if (productCard.querySelector('.product-img img')) {
                productImage = productCard.querySelector('.product-img img').src;
            } else if (document.querySelector('.product-image img')) {
                productImage = document.querySelector('.product-image img').src;
            }
            
            // 获取产品数量，默认为1
            let quantity = 1;
            const quantityInput = document.querySelector('.quantity-input');
            if (quantityInput) {
                quantity = parseInt(quantityInput.value, 10);
            }
            
            // 添加到购物车
            addToCart({
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: quantity
            });
            
            // 显示添加成功提示
            showToast(`${productName} 已成功加入购物车！`);
        });
    });
    
    // 立即购买按钮
    const buyButton = document.querySelector('.btn-buy');
    
    if (buyButton) {
        buyButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 跳转到结算页面（示例）
            alert('即将跳转到结算页面！');
        });
    }
}

// 更新购物车数量
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    
    if (cartCount) {
        // 从本地存储获取购物车数据
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        
        // 计算商品总数
        const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// 产品筛选功能
// 价格筛选功能与分页集成
function setupProductFilters() {
    const priceOptions = document.querySelectorAll('.filter-item:nth-child(1) .filter-options a');
    const salesOptions = document.querySelectorAll('.filter-item:nth-child(2) .filter-options a');
    const productCards = document.querySelectorAll('.product-card');
    
    // 价格筛选
    priceOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            priceOptions.forEach(o => o.classList.remove('active'));
            
            // 为当前选项添加active类
            this.classList.add('active');
            
            const filterType = this.textContent;
            
            // 获取当前可见的商品（根据分类筛选）
            const activeCategory = document.querySelector('.category-tabs a.active').getAttribute('data-category');
            const visibleCards = Array.from(productCards).filter(card => {
                return activeCategory === 'all' || card.getAttribute('data-category') === activeCategory;
            });
            
            // 根据价格排序
            if (filterType === '低到高') {
                visibleCards.sort((a, b) => {
                    const priceA = parseFloat(a.querySelector('.price').textContent.replace('¥', ''));
                    const priceB = parseFloat(b.querySelector('.price').textContent.replace('¥', ''));
                    return priceA - priceB;
                });
            } else if (filterType === '高到低') {
                visibleCards.sort((a, b) => {
                    const priceA = parseFloat(a.querySelector('.price').textContent.replace('¥', ''));
                    const priceB = parseFloat(b.querySelector('.price').textContent.replace('¥', ''));
                    return priceB - priceA;
                });
            }
            
            // 重新添加排序后的产品卡片
            const productGrid = document.querySelector('.product-grid');
            visibleCards.forEach(card => productGrid.appendChild(card));
            
            // 重新初始化分页，使用延迟确保DOM更新完成
            setTimeout(() => {
                // 如果setupPagination已定义，调用updatePagination方法
                const paginationLinks = document.querySelectorAll('.pagination a');
                if (paginationLinks.length > 0) {
                    // 确保第一页被选中
                    paginationLinks.forEach(link => link.classList.remove('active'));
                    paginationLinks[0].classList.add('active');
                    
                    // 触发分页更新
                    const event = new Event('click');
                    paginationLinks[0].dispatchEvent(event);
                }
            }, 50);
        });
    });
    
    // 销量筛选
    salesOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            salesOptions.forEach(o => o.classList.remove('active'));
            
            // 为当前选项添加active类
            this.classList.add('active');
            
            // 这里可以添加按销量排序的逻辑
            // 目前简单演示，实际应用可能需要从后端获取销量数据
            if (this.textContent === '最热销') {
                alert('按销量排序功能演示');
                
                // 同样，在销量排序后更新分页
                setTimeout(() => {
                    const paginationLinks = document.querySelectorAll('.pagination a');
                    if (paginationLinks.length > 0) {
                        paginationLinks.forEach(link => link.classList.remove('active'));
                        paginationLinks[0].classList.add('active');
                        
                        const event = new Event('click');
                        paginationLinks[0].dispatchEvent(event);
                    }
                }, 50);
            }
        });
    });
}

// 分页功能
function setupPagination() {
    const productCards = document.querySelectorAll('.product-card');
    const paginationContainer = document.querySelector('.pagination');
    const itemsPerPage = 3; // 每页显示3个商品
    
    if (!paginationContainer) return;
    
    // 初始化分页
    updatePagination();
    
    // 当分类标签被点击时，更新分页
    const categoryTabs = document.querySelectorAll('.category-tabs a');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 延迟一下执行，确保分类切换完成后再更新分页
            setTimeout(updatePagination, 10);
        });
    });
    
    // 筛选选项点击时更新分页
    const filterOptions = document.querySelectorAll('.filter-options a');
    filterOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 延迟一下执行，确保筛选完成后再更新分页
            setTimeout(updatePagination, 10);
        });
    });
    
    // 更新分页函数
    function updatePagination() {
        // 计算当前可见商品数量，尊重分类筛选
        const visibleProducts = Array.from(document.querySelectorAll('.product-card')).filter(card => {
            // 获取当前选中的分类
            const activeCategory = document.querySelector('.category-tabs a.active').getAttribute('data-category');
            
            // 检查商品是否属于当前分类
            return activeCategory === 'all' || card.getAttribute('data-category') === activeCategory;
        });
        
        // 计算需要的页数
        const totalPages = Math.ceil(visibleProducts.length / itemsPerPage);
        
        // 清空现有分页
        paginationContainer.innerHTML = '';
        
        // 如果只有一页或没有商品，只显示第一页
        if (totalPages <= 1) {
            const pageLink = document.createElement('a');
            pageLink.href = '#';
            pageLink.textContent = '1';
            pageLink.classList.add('active');
            paginationContainer.appendChild(pageLink);
            
            // 显示所有可见商品
            visibleProducts.forEach(card => {
                card.style.display = 'block';
            });
            
            return;
        }
        
        // 添加页码按钮
        for (let i = 1; i <= totalPages; i++) {
            const pageLink = document.createElement('a');
            pageLink.href = '#';
            pageLink.textContent = i;
            if (i === 1) pageLink.classList.add('active');
            paginationContainer.appendChild(pageLink);
            
            // 添加点击事件
            pageLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // 移除所有active类
                const allLinks = document.querySelectorAll('.pagination a');
                allLinks.forEach(link => link.classList.remove('active'));
                
                // 为当前页添加active类
                this.classList.add('active');
                
                // 显示当前页的商品
                showPage(parseInt(this.textContent));
            });
        }
        
        // 如果页数大于1，添加下一页按钮
        if (totalPages > 1) {
            const nextLink = document.createElement('a');
            nextLink.href = '#';
            nextLink.textContent = '>';
            paginationContainer.appendChild(nextLink);
            
            nextLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                const activePage = document.querySelector('.pagination a.active');
                const currentPage = parseInt(activePage.textContent);
                
                if (currentPage < totalPages) {
                    // 移除当前页的active类
                    activePage.classList.remove('active');
                    
                    // 为下一页添加active类
                    const nextPage = document.querySelector(`.pagination a:nth-child(${currentPage + 1})`);
                    nextPage.classList.add('active');
                    
                    // 显示下一页的商品
                    showPage(currentPage + 1);
                }
            });
        }
        
        // 初始显示第一页
        showPage(1);
    }
    
    // 显示指定页的商品
    function showPage(pageNumber) {
        // 获取当前可见的商品（根据分类筛选和当前DOM顺序）
        // 这里直接获取当前DOM中的顺序，这样会尊重价格排序的结果
        const visibleProducts = Array.from(document.querySelectorAll('.product-card')).filter(card => {
            // 获取当前选中的分类
            const activeCategory = document.querySelector('.category-tabs a.active').getAttribute('data-category');
            
            // 检查商品是否属于当前分类
            return activeCategory === 'all' || card.getAttribute('data-category') === activeCategory;
        });
        
        // 计算起始和结束索引
        const startIndex = (pageNumber - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        
        // 隐藏所有商品
        productCards.forEach(card => {
            card.style.display = 'none';
        });
        
        // 显示当前页的商品
        for (let i = startIndex; i < endIndex && i < visibleProducts.length; i++) {
            visibleProducts[i].style.display = 'block';
        }
        
        // 显示当前页码
        console.log(`已切换到第 ${pageNumber} 页，显示 ${visibleProducts.length} 个商品中的 ${Math.min(itemsPerPage, visibleProducts.length - startIndex)} 个`);
    }
}

// 更新购物车项数量
function updateCartItemQuantity(index, newQuantity) {
    // 从本地存储获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    // 更新指定商品的数量
    if (index >= 0 && index < cartItems.length) {
        cartItems[index].quantity = newQuantity;
        
        // 保存到本地存储
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        
        // 更新购物车UI
        updateCartCount();
        renderCartItems();
    }
}

// 清空购物车
function clearCart() {
    // 清空本地存储中的购物车数据
    localStorage.setItem('cartItems', JSON.stringify([]));
    
    // 更新购物车UI
    updateCartCount();
    renderCartItems();
    
    // 显示提示
    showToast('购物车已清空！');
}

// 移除购物车商品
function removeCartItem(index) {
    // 从本地存储获取最新购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    // 移除指定索引的商品
    cartItems.splice(index, 1);
    
    // 保存到本地存储
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    
    // 更新购物车UI
    updateCartCount();
    renderCartItems();
}

// 渲染购物车商品
function renderCartItems() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span');
    
    if (!cartItemsContainer) return;
    
    // 从本地存储获取最新购物车数据
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    
    // 清空当前购物车商品
    cartItemsContainer.innerHTML = '';
    
    if (cartItems.length === 0) {
        // 显示空购物车提示
        cartItemsContainer.innerHTML = '<div class="cart-empty">购物车还是空的哦~</div>';
        if (cartTotal) cartTotal.textContent = '¥0.00';
        
        // 清除清空购物车按钮（如果存在）
        const clearCartBtn = document.querySelector('.clear-cart-btn');
        if (clearCartBtn) {
            clearCartBtn.style.display = 'none';
        }
        
        return;
    }
    
    // 计算总金额
    let totalPrice = 0;
    
    // 添加购物车商品
    cartItems.forEach((item, index) => {
        // 计算商品价格
        const price = parseFloat(item.price.replace('¥', ''));
        const itemTotal = price * item.quantity;
        totalPrice += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} × 
                    <div class="cart-item-quantity-control">
                        <button class="cart-quantity-decrease" data-index="${index}">-</button>
                        <span class="cart-quantity-value">${item.quantity}</span>
                        <button class="cart-quantity-increase" data-index="${index}">+</button>
                    </div>
                </div>
            </div>
            <div class="cart-item-remove" data-index="${index}">×</div>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    // 添加清空购物车按钮
    const clearCartButton = document.createElement('div');
    clearCartButton.className = 'clear-cart-btn';
    clearCartButton.innerHTML = '清空购物车';
    clearCartButton.style.textAlign = 'center';
    clearCartButton.style.padding = '8px';
    clearCartButton.style.marginTop = '10px';
    clearCartButton.style.backgroundColor = '#f5f5f5';
    clearCartButton.style.cursor = 'pointer';
    clearCartButton.style.borderRadius = '4px';
    
    cartItemsContainer.appendChild(clearCartButton);
    
    // 更新总金额
    if (cartTotal) cartTotal.textContent = `¥${totalPrice.toFixed(2)}`;
    
    // 添加清空购物车事件
    clearCartButton.addEventListener('click', function(e) {
        e.stopPropagation(); // 阻止事件冒泡
        clearCart();
    });
    
    // 添加移除商品事件
    const removeButtons = document.querySelectorAll('.cart-item-remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 修复问题2：阻止事件冒泡
            const index = parseInt(this.getAttribute('data-index'), 10);
            removeCartItem(index);
        });
    });
    
    // 添加商品数量控制事件
    const decreaseButtons = document.querySelectorAll('.cart-quantity-decrease');
    const increaseButtons = document.querySelectorAll('.cart-quantity-increase');
    
    decreaseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const index = parseInt(this.getAttribute('data-index'), 10);
            const currentQuantity = cartItems[index].quantity;
            
            // 如果数量为1，再减就相当于删除
            if (currentQuantity === 1) {
                removeCartItem(index);
            } else {
                updateCartItemQuantity(index, currentQuantity - 1);
            }
        });
    });
    
    increaseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止事件冒泡
            const index = parseInt(this.getAttribute('data-index'), 10);
            const currentQuantity = cartItems[index].quantity;
            
            updateCartItemQuantity(index, currentQuantity + 1);
        });
    });
    
    // 为所有购物车内元素添加样式
    const cartQuantityControl = document.querySelectorAll('.cart-item-quantity-control');
    cartQuantityControl.forEach(control => {
        control.style.display = 'inline-flex';
        control.style.alignItems = 'center';
        control.style.marginLeft = '5px';
    });
    
    const cartQuantityButtons = document.querySelectorAll('.cart-quantity-decrease, .cart-quantity-increase');
    cartQuantityButtons.forEach(button => {
        button.style.width = '20px';
        button.style.height = '20px';
        button.style.lineHeight = '18px';
        button.style.textAlign = 'center';
        button.style.border = '1px solid #ddd';
        button.style.background = '#f5f5f5';
        button.style.cursor = 'pointer';
        button.style.userSelect = 'none';
    });
    
    const cartQuantityValues = document.querySelectorAll('.cart-quantity-value');
    cartQuantityValues.forEach(value => {
        value.style.padding = '0 5px';
        value.style.minWidth = '20px';
        value.style.textAlign = 'center';
    });
}

// 购物车功能
function setupCartSystem() {
    // 初始化购物车计数
    updateCartUI();
    
    // 购物车图标点击事件
    const cartIcon = document.querySelector('.cart-icon');
    const cartPopup = document.querySelector('.cart-popup');
    
    if (cartIcon && cartPopup) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation(); // 阻止事件冒泡
            cartPopup.classList.toggle('active');
            // 每次打开购物车时更新显示
            renderCartItems();
        });
        
        // 点击页面其他地方关闭购物车
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.cart') && cartPopup.classList.contains('active')) {
                cartPopup.classList.remove('active');
            }
        });
        
        // 阻止购物车弹出层的点击事件冒泡
        cartPopup.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // 更新购物车UI
    function updateCartUI() {
        const cartCount = document.querySelector('.cart-count');
        
        if (cartCount) {
            // 从本地存储获取最新购物车数据
            const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
            
            // 计算商品总数
            const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
    }
}

// 产品详情页面加载
function loadProductDetail() {
    // 获取标签页元素
    const tabLinks = document.querySelectorAll('.content-tabs a');
    const contentBody = document.querySelector('.content-body');
    
    // 如果不在产品详情页，则返回
    if (!tabLinks.length || !contentBody) return;
    
    // 保存当前详情内容
    const detailContent = contentBody.innerHTML;
    
    // 创建用户评价内容（示例数据）
    const reviewContent = ``;
    
    // 为标签添加点击事件
    tabLinks.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有active类
            tabLinks.forEach(t => t.classList.remove('active'));
            
            // 为当前标签添加active类
            this.classList.add('active');
            
            // 切换内容
            if (this.textContent === '产品详情') {
                contentBody.innerHTML = detailContent;
            } else if (this.textContent === '用户评价') {
                contentBody.innerHTML = reviewContent;
            }
        });
    });
    
    console.log("产品详情页面已加载");
}