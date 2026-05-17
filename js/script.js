let sec = document.querySelector('.s'),
  min = document.querySelector('.m'),
  hour = document.querySelector('.h')

let elSec = document.querySelector('.seconds'),
  elMinutes = document.querySelector('.minutes'),
  elHours = document.querySelector('.hours')


function clock() {

  let time = new Date()

  let second = time.getSeconds() * 6,
    minutes = time.getMinutes() * 6,
    hours = time.getHours() * 30

  sec.style = `transform: rotate(${second}deg); transition: 1s linear;`
  min.style = `transform: rotate(${minutes}deg); transition: 1s linear;`
  hour.style = `transform: rotate(${hours}deg); transition: 1s linear;`

  sec.animate([
    {
      transform: `rotate(${second}deg)`,
    },
    {
      transform: `rotate(${second + 6}deg)`,
    }
  ],
    {
      fill: 'forwards',
      duration: 1000
    }
  )


  elSec.innerHTML = time.getSeconds() < 10 ? '0' + time.getSeconds() : time.getSeconds()

  elMinutes.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes()

  elHours.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours()


  setTimeout(() => {
    clock()
  }, 1000)

}


clock()



let links = document.querySelectorAll('.tabsItem')
let content = document.querySelectorAll('.tabsContentItem')


links.forEach((item, i) => {
  item.addEventListener('click', () => {

    links.forEach(el => el.classList.remove('active'))
    content.forEach(el => el.classList.remove('active'))

    item.classList.add('active')
    content[i].classList.add('active')
  })
})

// for (let i = 0; i < links.length; i++) {

//   links[i].addEventListener('click', () => {

//     for (let x = 0; x < content.length; x++) {
//       links[x].classList.remove('active')
//       content[x].classList.remove('active')
//     }

//     links[i].classList.add('active')
//     content[i].classList.add('active')
//   })

// }


