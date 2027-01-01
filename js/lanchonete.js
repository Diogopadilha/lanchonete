let codigoLanche = document.getElementById("codigo")
        let quantidadeLanche = document.getElementById("quantidade")

        let btnPedir = document.querySelector(".pedir")
       
        let res = document.querySelector(".resposta")

        btnPedir.addEventListener('click', ()=>{
            let codigo = codigoLanche.value
            let codigoTexto = codigo.trim()

            let quantidade = quantidadeLanche.value
            let quantidadeTexto = quantidade.trim()

            if(codigo <= 0 || codigoTexto === "" || quantidade <= 0 || quantidadeTexto  === ""){
                alert("Campos de entrada vaios\nDigite um valor acima de 1\nNão aceito letras")
                quantidadeLanche.value =""
                quantidadeLanche.focus()
                codigoLanche.value = ""
                codigoLanche.focus()

                return
            }else{
               let nome
               let preco
                switch(Number(codigo)){
                    case 1:
                        nome = "X-burguer"
                        preco = 18
            
                        break
                    case 2 : 
                        nome = "Cachorro Quente"
                        preco = 12

                        break
                    case 3 :
                        nome = "Misto-Quente"
                        preco = 10
                        break
                    default:
                        alert("Opção invalida \n escolha as opcoes de 1 a 3")
                        res.innerHTML = ""
                        return
                   
                }
                quantidadeLanche.value =""
                quantidadeLanche.focus()
                codigoLanche.value = ""
                codigoLanche.focus()
                let valorTotal = quantidade * preco
                res.innerHTML = `O lanche escolhido foi: ${nome}<br>
                A quantidade pedida foi: ${quantidade}<br>
                O valor final sera de R$${valorTotal.toFixed(2).replace(".",",")}`
            }
            

           
        })