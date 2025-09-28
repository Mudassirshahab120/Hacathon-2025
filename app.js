<script>
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarCenter = document.querySelector('.navbar-center');
    const navbarRight = document.querySelector('.navbar-right');

    menuToggle.addEventListener('click', () => {
        navbarCenter.classList.toggle('active');
        navbarRight.classList.toggle('active');
    });



    
</script>
