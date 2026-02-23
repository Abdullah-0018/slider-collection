let container;
let wrapper;
let items;
let itemWidth = 140; 
let itemMargin = 20; 
let totalItemWidth = itemWidth + itemMargin;
let totalContentWidth;
let currentTranslate = 0;
let maxTranslate = 0;
let minTranslate = 0;
let isDragging = false;
let startX = 0;
let startTranslate = 0;


function initSlider() {
    container = document.querySelector('.slider-container');
    wrapper = document.querySelector('.image-wrapper');
    items = document.querySelectorAll('.image-item');
 
    totalContentWidth = items.length * totalItemWidth - itemMargin;
    
    updateBoundaries();
    addEventListeners();
}

function addEventListeners() {
  
    container.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    

    container.addEventListener('touchstart', startDrag);
    document.addEventListener('touchmove', drag);
    document.addEventListener('touchend', endDrag);
    
 
    container.addEventListener('wheel', handleWheel);
    

    items.forEach(function(item) {
        item.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });
    });
    
  
    window.addEventListener('resize', handleResize);
}

function handleWheel(e) {
    e.preventDefault();
    
    const scrollSensitivity = 2;
    let newTranslate = currentTranslate - (e.deltaX * scrollSensitivity);
    

    newTranslate = Math.max(minTranslate, Math.min(maxTranslate, newTranslate));
    
    currentTranslate = newTranslate;
    wrapper.style.transform = `translateX(${currentTranslate}px)`;
}

function startDrag(e) {
    isDragging = true;
    startX = getX(e);
    startTranslate = currentTranslate;
    
    container.style.cursor = 'grabbing';
    wrapper.style.transition = 'none';
    
    e.preventDefault();
}

function drag(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    
    const currentX = getX(e);
    const deltaX = currentX - startX;
    let newTranslate = startTranslate + deltaX;
    
   
    newTranslate = Math.max(minTranslate, Math.min(maxTranslate, newTranslate));
    
    currentTranslate = newTranslate;
    wrapper.style.transform = `translateX(${currentTranslate}px)`;
}

function endDrag() {
    if (!isDragging) return;
    
    isDragging = false;
    container.style.cursor = 'grab';
    wrapper.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
    
    
    snapToNearestItem();
}

function snapToNearestItem() {
    
    const itemIndex = Math.round(-currentTranslate / totalItemWidth);
    const maxItemIndex = Math.max(0, Math.ceil(-minTranslate / totalItemWidth));
    
    const clampedIndex = Math.max(0, Math.min(itemIndex, maxItemIndex));
    currentTranslate = -clampedIndex * totalItemWidth;
    
  
    currentTranslate = Math.max(minTranslate, Math.min(maxTranslate, currentTranslate));
    
    wrapper.style.transform = `translateX(${currentTranslate}px)`;
}

function updateBoundaries() {

    maxTranslate = 0;
    minTranslate = Math.min(0, container.offsetWidth - totalContentWidth);
    
  
    if (currentTranslate < minTranslate) {
        currentTranslate = minTranslate;
        wrapper.style.transform = `translateX(${currentTranslate}px)`;
    }
}

function getX(e) {
    return e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
}

function handleResize() {
    updateBoundaries();
}


document.addEventListener('DOMContentLoaded', function() {
    initSlider();
});