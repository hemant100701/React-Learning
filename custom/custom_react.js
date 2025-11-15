
function customRender(ReactElement,container)
{
    const DOM_Element = document.createElement(ReactElement.type);
    DOM_Element.innerHTML = ReactElement.children;

    for(const prop in ReactElement.props)
    {
        if(prop==='children') continue;
        DOM_Element.setAttribute(prop,ReactElement.props[prop]);
    }

    container.appendChild(DOM_Element);

    
}
const ReactElement = {
    type:'a',
    props:{
        href:'https://google.com',
        target:'_blank'
    },
    children:'click to visit the Google'
};

const mainContainer = document.querySelector('#root');

customRender(ReactElement,mainContainer);