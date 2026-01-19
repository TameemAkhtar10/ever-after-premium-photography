export let scrolltosection  = (sectionid)=> {
    let element = document.getElementById(sectionid)
    if (element){
        window.scrollTo({
            top :element.offsetTop - 80 ,
            behavior :'smooth'
        })
    }
}