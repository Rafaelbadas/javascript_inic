let meta = {
    value: "andar sobre a grama dourada (por do sol)",
    checked: true,
}

let metas = [
    meta,
    {
        value: "lu-iraf: lerei um livro por mês",
        checked: false,
        log: (info) => {
            console.log(info)
        }
    }
]

console.log(metas[0].value)
console.log(metas[1].value)

metas[1].value = "lu-iraf: ñ é mais ler um livro"
metas.log(metas.value)



const criarMeta = () => { }