window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar')

  if(window.scrollY > 50){
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.4)'
  } else {
    navbar.style.boxShadow = 'none'
  }
})

const form = document.querySelector('.contact-form')

form.addEventListener('submit', (e) => {
  alert('Message Sent Successfully!')
  form.reset()
})
