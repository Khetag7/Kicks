<script setup>
  const cartCount = ref(0)
  
  const handleCartClick = () => 
  {
    if(cartCount.value < 99)
    {
      cartCount.value++
    }
  }
  
  
</script>

<template>
    <header>
      <div class="g-container">
        <div class="g-header g-flex">
          <nav class="header__nav g-flex" aria-label="Main navigation">
          <a href="#drops" class="header__nav-text">New Drops 🔥</a>
          <ul class="header__nav-list-men">
            <li class="header__nav-list-li">
              <button class="header__nav-list-btn g-flex" aria-expanded="false">
                Men
                <img src="~/assets/images/icons/ArrowDown.svg" alt="Arrow Down">
              </button>
            </li>
          </ul>
          <ul class="header__nav-list-women">
            <li class="header__nav-list-li">
              <button class="header__nav-list-btn g-flex" aria-expanded="false">
                Women
                <img src="~/assets/images/icons/ArrowDown.svg" alt="Arrow Down">
              </button>
            </li>
          </ul>
        </nav>
        
        <a href="/" class="header__logo">
          <img src="~/assets/images/logoes/KicksLogo.svg" alt="Kicks Logo" class="header__logo-img">
        </a>
        
        <div class="header__actions g-flex">
          <button class="header__action-btn header__search-btn">
            <img src="~/assets/images/icons/searchIcon.svg" alt="Search Icon">
          </button>
          
          <button class="header__action-btn header__user-btn">
            <img src="~/assets/images/icons/userIcon.svg" alt="User Icon">
          </button>
          
          <button class="header__action-btn header__cart-btn" @click="handleCartClick">
            <div class="header__cart-img g-flex">
              <span class="header__cart-img-count"> {{ cartCount }} </span>
            </div>
          </button>
        </div>
        </div>
        
      </div>
    </header>
</template>

<style scoped lang="scss">
@use '@/assets/styles/variables' as *;

.g-header
{
  background-color: #FAFAFA;
  border-radius: 24px;
  padding: 32px;
}
.header__nav
{
  gap: 40px;
}
.header__nav-text
{
  @include g-heading-texts;
  color: #232321;
}
.header__nav-list-btn
{
  @include g-heading-texts;
  color: #232321;
  gap: 4.20px;
}
.header__actions
{
  gap: 45px;
}
.header__cart-img
{
  border-radius: 32px;
  justify-content: center;
  padding: 10px;
  width: 32px;
  height: 32px;
  background-color: #FFA52F;
  
  &-count
  {
    @include g-heading-texts;
    color: #232321;
    white-space: nowrap;
  }
}
</style>
