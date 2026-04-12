

slider : 

const [currentIndex, setCurrentIndex] = usestate(0) //controls the current card

useEffect(() => {
    if(animals.length>1) {  //if we have minimum 2 cards, make slider

setInterval(() => {
    setCurrentIndex((prev)=> prev+1 % animals.length)  //% because, when the last animal loads, the length+1 is equal to length of animals, and currentIndex goes to 0, starts from the beginning.
}, 4000)
    }

}, [animals])       //when animals load




<div className="relative w-full h-80 mb-12 overflow-hidden">    
        {animals.map((animal, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={animal.id}
              className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
                isActive
                  ? "translate-x-0 opacity-100"
                  : index < currentIndex
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
              }`}
            >

1. position: relative გავუწერეთ მშობელ კლასს, რადგან, position absolute-ს აქვს შემდეგი თვისება:
მას ენიჭება left right top bottom ფუნქციები, და ამავდროულად, ის ჩაჯდება მშობელ კონტეინერში და არ წავა არსად, წინააღმდეგ შემთხვევაში ჩაჯდებოდა მთლიანი დოკუმენტის ფანჯარაში
2.overflow: hidden. თუ კონტეინერში child ელემენტი, გასცდება div-ის საზღვრებს, ის აღარ გამოჩნდება.
სლაიდერში ეს აუცილებელია. როცა ქარდი გადადის მარცხნივ ან მარჯვნივ,  მისი ნაწილი გარეთ გადის, მაგრამ, ჩვენ არ გვინდა გამოვაჩინოთ ეკრანს გარეთ გასული ნაწილი.



//------------------------------------------მთლიანობაში---------------------------------------------------------------------------


ეს div არის სლაიდერის ფანჯარა:
იკავებს მთელ სიგანეს (w-full),
აქვს ფიქსირებული სიმაღლე (h-80),
ქვემოთ სივრცე (mb-12),
შიგნით ელემენტები განთავსდებიან მისი საზღვრების მიმართ (relative),
და გარეთ გასული ნაწილები დამალულია (overflow-hidden).

//-----------------------------------------------------------------------------------------------------------------------------------
3. map -ით მოგვაქვს animal-ები, რომელიც შენახულია localStorage-ში. 
4.const isActive = index === currentIndex თუ animal.index ემთხვევა currentIndex, მაშინ ქარდი არის აქტიური, ამის მიხედვით ვანიჭებთ კლასებს css ში
5.className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
  isActive
    ? "translate-x-0 opacity-100"
    : index < currentIndex
      ? "-translate-x-full opacity-0"
      : "translate-x-full opacity-0"
}`}

absolute top-0 left-0 w-full h-full ყველა ქარდი ზუსტად ერთ ადგილასაა, მშობლის საზღვრებში.
transition all duration 1000 ease-in-out ყველა ცვლილება(transform, opacity) ხდება გლუვად, 1 წამში.

თუ კლასი აქტიურია isActive ? true -> "translate-x-0 opacity-100" ცენტრშია და სრულად ჩანს. 
თუ ქარდი უკვე იყო და ახლა უნდა წავიდეს მარცხნივ ->  -translate-x-full opacity-0" გადადის მარცხნივ და ქრება
თუ ქარდი ახალია და უნდა შემოვიდეს:  "translate-x-full opacity-0"