/*

<div id="container">
  <h1>i am heading1</h1>
  <h1>i am heading2</h1>
</div>

*/ // const containerDiv = React.createElement("div", { id: "container" }, [
//   React.createElement("h1", {}, "i am heading1"),
//   React.createElement("h1", {}, "i am heading2"),
// ]);
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(containerDiv);
/*
 <div id="parent">

<div id="container1">
  <h1>i am heading1</h1>
  <h2>i am heading2</h1>
</div>
<div id="container2">
  <h1>i am heading1</h1>
  <h2>i am heading2</h1>
</div>
    </div>


*/ const parentDiv = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "container1"
    }, [
        React.createElement("h1", {}, "i am heading1"),
        React.createElement("h2", {}, "i am heading2")
    ]),
    React.createElement("div", {
        id: "container2"
    }, [
        React.createElement("h1", {}, "i am heading1"),
        React.createElement("h2", {}, "i am heading2")
    ])
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parentDiv);

//# sourceMappingURL=REACT.6bd02f5a.js.map
