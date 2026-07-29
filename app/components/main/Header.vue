<script setup>

</script>

<template>
    <header>
      <div class="g-container">
        <div class="g-header g-flex">
          <nav class="header__nav g-flex" aria-label="Main navigation">
          <span class="header__nav-text">New Drops 🔥</span>
          <ul class="header__nav-list-men">
            <li class="header__nav-list-li">
              <button class="header__nav-list-btn" aria-expanded="false">
                Men
                <span class="header__nav-arrowDown">▼</span>
              </button>
            </li>
          </ul>
          <ul class="header__nav-list-women">
            <li class="header__nav-list-li">
              <button class="header__nav-list-btn" aria-expanded="false">
                Women
                <span class="header__nav-arrowDown">▼</span>
              </button>
            </li>
          </ul>
        </nav>
        
        <a href="/" class="header__logo">
          <img src="~/assets/images/logoes/KicksLogo.svg" alt="Kicks Logo" class="header__logo-img">
        </a>
        
        <div class="header__actions">
          <button class="header__action-btn header__search-btn">
            <img src="~/assets/images/icons/searchIcon.svg" alt="Search Icon">
          </button>
          
          <button class="header__action-btn header__user-btn">
            <img src="~/assets/images/icons/userIcon.svg" alt="User Icon">
          </button>
          
          <button class="header__action-btn header__cart-btn">
            <div class="header__cart-img">
              <span class="header__cart-img-count">0</span>
            </div>
          </button>
        </div>
        </div>
        
      </div>
    </header>
</template>

<style scoped lang="scss">
.g-header
{
  background-color: #FAFAFA;
  border-radius: 24px;
  padding: 32px;
}
</style>
