/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    const roman = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };
    //разделяем введенную строку на символы
    s = s.split('');
    //переменная, в котором будем складывать результат
    value = 0;

    for(let i=0; i<s.length; i++) {
        let curr = roman[s[i]];
        let next = roman[s[i+1]]

        //проверка на наличие вычитания
        if(next!=0 && curr<next){
            /*проверка на правильность вычитания: 
            I может стоять только перед V и X,
            X может стоять только перед L и C,
            C может стоять только перед D и M,
            */
            if(next/curr == 5 || next/curr == 10) { value += next-curr; i++; } //прибавляем сразу индекс, поскольку мы использовали два числа сразу
            else return;
        } else value += curr;
    }
    return value;
};
