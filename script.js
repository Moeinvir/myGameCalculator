var spiker = [
    0,//point
    0,//ace
    0,//blcok
    0,//bestdue
    0,//setterDodge
    0,//attacker
    0,//pass
    0//recive
]
var libero = [
    0,//point
    0,//bestdue
    0,//pass
    0,//recive
    0,//reciveBlock
    0 //dive
]
var vs1 = [
    0,//point
    0,//ace
    0,//block
    0,//recive
]
const teamVteam = [{points:4,ace:5,blcok:3,recive:3} ,
    {points:6,ace:7,blcok:6,bestdue:8,setterDodge:6,attacker:7,pass:4,recive:4,reciveBlock:6,dive:7},
    {points:7,ace:9,blcok:7,bestdue:10,setterDodge:8,attacker:9,pass:4,recive:5,reciveBlock:7,dive:9},
    {points:9,ace:10,blcok:8,bestdue:12,setterDodge:10,attacker:12,pass:6,recive:6,reciveBlock:8,dive:12},
    {points:10,ace:12,blcok:8,bestdue:14,setterDodge:12,attacker:14,pass:7,recive:7,reciveBlock:9,dive:14},
    {points:12,ace:14,blcok:9,bestdue:16,setterDodge:14,attacker:16,pass:9,recive:9,reciveBlock:11,dive:16}
]
const teamNum = document.getElementById("TeamNumber");
const posts = document.getElementById("TeamPost")
const formMain = document.getElementById("formMain")
const inputAll = document.getElementById("inputAlls")

teamNum.addEventListener("change" , ()=>{
    if (teamNum.value == "1") {
        inputAll.innerHTML = `
        <div class="inputItem">
            <label for="points">Points :</label>
            <input id="points" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="ace">Ace :</label>
            <input id="ace" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="block">Block :</label>
            <input id="block" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="recive">Recive :</label>
            <input id="recive" class="inputStyle" type="number">
        </div>`
    }
    else{
        if (posts.value == "libero") {
            inputAll.innerHTML = `
            <div class="inputItem">
                <label for="points">Points :</label>
                <input id="points" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="bestdue">Best due :</label>
                <input id="bestdue" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="pass">Successful Pass :</label>
                <input id="pass" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="recive">Recive :</label>
                <input id="recive" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="reciveBlock">Recive Block :</label>
                <input id="reciveBlock" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="dive">Dive :</label>
                <input id="dive" class="inputStyle" type="number">
            </div>`
        }
        else {
            inputAll.innerHTML = `
            <div class="inputItem">
                <label for="points">Points :</label>
                <input id="points" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="ace">Ace :</label>
                <input id="ace" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="block">Block :</label>
                <input id="block" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="bestdue">Best due :</label>
                <input id="bestdue" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="setterDodge">Setter dodge :</label>
                <input id="setterDodge" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="attacker">Attacker dodge :</label>
                <input id="attacker" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="pass">Successful Pass :</label>
                <input id="pass" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="recive">Recive :</label>
                <input id="recive" class="inputStyle" type="number">
            </div>
            `
        }
    }
})
posts.addEventListener("change", ()=> {
    if (teamNum.value == "1") {
        inputAll.innerHTML = `
        <div class="inputItem">
            <label for="points">Points :</label>
            <input id="points" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="ace">Ace :</label>
            <input id="ace" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="block">Block :</label>
            <input id="block" class="inputStyle" type="number">
        </div>
        <div class="inputItem">
            <label for="recive">Recive :</label>
            <input id="recive" class="inputStyle" type="number">
        </div>`
    }
    else{
        if (posts.value == "libero") {
            inputAll.innerHTML = `
            <div class="inputItem">
                <label for="points">Points :</label>
                <input id="points" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="bestdue">Best due :</label>
                <input id="bestdue" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="pass">Successful Pass :</label>
                <input id="pass" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="recive">Recive :</label>
                <input id="recive" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="reciveBlock">Recive Block :</label>
                <input id="reciveBlock" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="dive">Dive :</label>
                <input id="dive" class="inputStyle" type="number">
            </div>`
        }
        else {
            inputAll.innerHTML = `
            <div class="inputItem">
                <label for="points">Points :</label>
                <input id="points" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="ace">Ace :</label>
                <input id="ace" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="block">Block :</label>
                <input id="block" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="bestdue">Best due :</label>
                <input id="bestdue" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="setterDodge">Setter dodge :</label>
                <input id="setterDodge" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="attacker">Attacker dodge :</label>
                <input id="attacker" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="pass">Successful Pass :</label>
                <input id="pass" class="inputStyle" type="number">
            </div>
            <div class="inputItem">
                <label for="recive">Recive :</label>
                <input id="recive" class="inputStyle" type="number">
            </div>
            `
        }
    }
})
var result = 0;
function calculator(){
    if(teamNum.value == "1"){
        result = vs1[0] * teamVteam[0].points + vs1[1] * teamVteam[0].ace + vs1[2] * teamVteam[0].blcok + vs1[3] * teamVteam[0].recive;
    }
    else{
        if (posts.value == "libero") {
            if (teamNum.value == "2") {
                result = libero[0] * teamVteam[1].points + libero[1] * teamVteam[1].bestdue + libero[2] * teamVteam[1].pass + libero[3] * teamVteam[1].recive + libero[4] * teamVteam[1].reciveBlock + libero[5] * teamVteam[1].dive;
            }
            else if (teamNum.value == "3") {
                result = libero[0] * teamVteam[2].points + libero[1] * teamVteam[2].bestdue + libero[2] * teamVteam[2].pass + libero[3] * teamVteam[2].recive + libero[4] * teamVteam[2].reciveBlock + libero[5] * teamVteam[2].dive;
            }
            else if (teamNum.value == "4") {
                result = libero[0] * teamVteam[3].points + libero[1] * teamVteam[3].bestdue + libero[2] * teamVteam[3].pass + libero[3] * teamVteam[3].recive + libero[4] * teamVteam[3].reciveBlock + libero[5] * teamVteam[3].dive;
            }
            else if (teamNum.value == "5") {
                result = libero[0] * teamVteam[4].points + libero[1] * teamVteam[4].bestdue + libero[2] * teamVteam[4].pass + libero[3] * teamVteam[4].recive + libero[4] * teamVteam[4].reciveBlock + libero[5] * teamVteam[4].dive;
            }
            else if (teamNum.value == "6") {
                result = libero[0] * teamVteam[5].points + libero[1] * teamVteam[5].bestdue + libero[2] * teamVteam[5].pass + libero[3] * teamVteam[5].recive + libero[4] * teamVteam[5].reciveBlock + libero[5] * teamVteam[5].dive;
            }
        }else{
            if (teamNum.value == "2") {
                result = spiker[0] * teamVteam[1].points + spiker[1] * teamVteam[1].ace + spiker[2] * teamVteam[1].blcok + spiker[3] * teamVteam[1].bestdue + spiker[4] * teamVteam[1].setterDodge + spiker[5] * teamVteam[1].attacker + spiker[6] * teamVteam[1].pass + spiker[7] * teamVteam[1].recive; 
            }
            else if (teamNum.value == "3") {
                result = spiker[0] * teamVteam[2].points + spiker[1] * teamVteam[2].ace + spiker[2] * teamVteam[2].blcok + spiker[3] * teamVteam[2].bestdue + spiker[4] * teamVteam[2].setterDodge + spiker[5] * teamVteam[2].attacker + spiker[6] * teamVteam[2].pass + spiker[7] * teamVteam[2].recive;
            }
            else if (teamNum.value == "4") {
                result = spiker[0] * teamVteam[3].points + spiker[1] * teamVteam[3].ace + spiker[2] * teamVteam[3].blcok + spiker[3] * teamVteam[3].bestdue + spiker[4] * teamVteam[3].setterDodge + spiker[5] * teamVteam[3].attacker + spiker[6] * teamVteam[3].pass + spiker[7] * teamVteam[3].recive;
            }
            else if (teamNum.value == "5") {
                result = spiker[0] * teamVteam[4].points + spiker[1] * teamVteam[4].ace + spiker[2] * teamVteam[4].blcok + spiker[3] * teamVteam[4].bestdue + spiker[4] * teamVteam[4].setterDodge + spiker[5] * teamVteam[4].attacker + spiker[6] * teamVteam[4].pass + spiker[7] * teamVteam[4].recive;
            }
            else if (teamNum.value == "6") {
                result = spiker[0] * teamVteam[5].points + spiker[1] * teamVteam[5].ace + spiker[2] * teamVteam[5].blcok + spiker[3] * teamVteam[5].bestdue + spiker[4] * teamVteam[5].setterDodge + spiker[5] * teamVteam[5].attacker + spiker[6] * teamVteam[5].pass + spiker[7] * teamVteam[5].recive;
            }
        }
    }
    alert(result)
    result = 0;
}
document.getElementById("calculate").addEventListener("click",(event)=>{
    event.preventDefault();
        const inputs = document.querySelectorAll(".inputStyle");
        let i = 0;
        if (teamNum.value == "1") {
            inputs.forEach(item => {
                if (item.value) {
                    vs1[i] = item.value;
                    i++;
                }
                else{
                    i++;
                }
            });
            libero.forEach(item=>console.log(item));
        }
        else if (posts.value == "libero") {
            inputs.forEach(item => {
                if (item.value) {
                    libero[i] = item.value;
                    i++;
                }
                else{
                    i++;
                }
            });
        }
        else{
            inputs.forEach(item => {
                if (item.value) {
                    spiker[i] = item.value;
                    i++;
                }
                else{
                    i++;
                }
            });
        }
        calculator()
})

