// // const title = document.getElementById("title");

// // title.innerText = "Got you!";

// // console.log(title.id);
// // console.log(title.className);

// // ㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ

// // const Helloooo = document.getElementsByClassName("hello");

// // const title = document.getElementsByTagName("h1");

// // const title = document.querySelector(".hello h1"); // css 셀렉터
// // hello 가 class name 이라는 것과 그 안의 h1을 명시, 안에 element 를 검색할 수 있음.
// // 하지만 말 그대로 첫 번째 elemenet 만 나옴. array 로 나오지 않음.

// // const title = document.querySelectorAll(".hello h1"); // 다 가져오고 싶으면 all 로 !

// // const title = document.querySelector("#hello"); // 이거랑 밑에 코드는 같은 의미!
// // const title = document.getElementById("hello"); //h

// // const title = document.querySelector(".hello h1"); // hello 라는 class 내부의 h1을 가져오는 것.
// const h1 = document.querySelector("div.hello:first-child h1"); // hello 라는 class 내부의 h1을 가져오는 것.

// // console.log(title);
// // console.dir(title);

// // title.innerText = "Hello";

// // title.style.color = "blue"; // h1 안에 여러 객체 중 에서 찾고 그 값을 바꾸는 방법.

// // console.dir(title);

// function handletTitleClick() {
//   //console.log("tltle was clicked!");
//   //h1.style.color = "blue";
//   const clickedClass = "clicked";
//   //   if (h1.className === "clickedClass") {
//   //     h1.className = "";
//   //   } else {
//   //     h1.className = "clickedClass";
//   //   }
//   // 여기서 className 은 이전에 class 들은 상관하지 않고 모든 걸 바꿔버림
//   // 하지만 밑에처럼 classList는 몇 몇 부분만 바꿀 수 있음
//   if (h1.classList.contains(clickedClass)) {
//     h1.classList.remove(clickedClass);
//   } else {
//     h1.classList.add(clickedClass);
//   }
// } // 이 코드가 toggle 라는 함수랑 똑같이 작용!
// // h1.classList.toggle("clicked");

// // function handleMouseEnter() {
// //   h1.innerText = "Mouse is here!";
// // }

// // function handleMouseLeave() {
// //   h1.innerText = "Mouse is gone!";
// // }

// // function handWindowResize() {
// //   document.body.style.backgroundColor = "tomato";
// // }

// h1.addEventListener("click", handletTitleClick); // 바로 실행이 아닌 click 을 누른 경우에만 실행이 되게 함!
// // h1.addEventListener("mouseenter", handleMouseEnter);
// // h1.addEventListener("mouseleave", handleMouseLeave);
// // // 또는 title.onclick = handLetTitleClick; (밑에것도 동일) 처럼 바꿀 수 있음.

// // window.addEventListener("resize", handWindowResize);
