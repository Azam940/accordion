const accordionHeader = document.querySelectorAll(".accordion_header")
const accordionContent = document.querySelectorAll(".accordion_content")

accordionHeader.forEach((header) => {
    header.addEventListener("click", () => {
        const accordionItem = header.parentElement;
        const accordionContents = accordionItem.querySelector('.accordion_content')

        accordionContent.forEach((content) => {
            if (content !== accordionContents) {
                content.classList.remove("active");
                content.style.maxHeight = "0";
            }
        })



        accordionContents.classList.toggle('active')

        if (accordionContents.classList.contains("active")) {
            accordionContents.style.maxHeight = accordionContents.scrollHeight + "px"
        } else {
            accordionContents.style.maxHeight = "0";
        }
    })
})