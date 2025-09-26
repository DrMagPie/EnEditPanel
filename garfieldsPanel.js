const buttons = [
  {
    title: "Верно",
    icon: "fa-check",
    template: '<span style="color: #00FF00">Верно</span>!',
  },
  {
    title: "Неверно",
    icon: "fa-xmark",
    template: '<span style="color: #FF0000">Неверно</span>!',
  },
  {
    title: "Координаты",
    icon: "fa-map-marker-alt",
    template:
      'Направляйтесь сюда: <a href="geo:$selection?q=$selection">$selection</a>',
  },
  {
    title: "Уровень опастности низкий",
    icon: "fa-helmet-safety",

    template: '<span style="color: yellow;"><b>УО:</b> 1 - не опасно;</span>\n',
  },
  {
    title: "Уровень опастности средний",
    icon: "fa-skull",

    template:
      '<span style="color: yellow;"><b>УО:</b> 2 - средняя опасность;</span>\n',
  },
  {
    title: "Уровень опастности высокий",
    icon: "fa-skull-crossbones",
    template:
      '<span style="color: yellow;"><b>УО:</b> 3 - высокая опасность;</span>\n',
  },
  {
    title: "Уровень шума низкий",
    icon: "fa-volume-off",
    template:
      '<span style="color: yellow;"><b>УШ:</b> 3 - разговаривать шепотом, желательна светомаскировка, не светить по окнам; </span>\n',
  },
  {
    title: "Уровень шума средний",
    icon: "fa-volume-low",
    template:
      '<span style="color: yellow;"><b>УШ:</b> 2 - говорить в половину голоса; </span>\n',
  },
  {
    title: "Уровень шума высокий",
    icon: "fa-volume-high",
    template:
      '<span style="color: yellow;"><b>УШ:</b> 1 - можно говорить, но не кричать; </span>\n',
  },
  {
    title: "Форма ответа код",
    content: "<b>ФО:</b> code",
    template: '<span style="color: yellow;"><b>ФО:</b> code</span>\n',
  },
  {
    title: "Форма ответа",
    content: "<b>ФО:</b> word",
    template: '<span style="color: yellow;"><b>ФО:</b> word</span>\n',
  },
];

$("head").append('<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/fontawesome.min.css" integrity="sha512-UuQ/zJlbMVAw/UU8vVBhnI4op+/tFOpQZVT+FormmIEhRSCnJWyHiBbEVgM4Uztsht41f3FzVWgLuwzUqOObKw==" crossorigin="anonymous" referrerpolicy="no-referrer" />');
$("head").append('<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/solid.min.css" integrity="sha512-Hp+WwK4QdKZk9/W0ViDvLunYjFrGJmNDt6sCflZNkjgvNq9mY+0tMbd6tWMiAlcf1OQyqL4gn2rYp7UsfssZPA==" crossorigin="anonymous" referrerpolicy="no-referrer" />');
$("head").append(`<style>div.stylebutton{padding:0px 7px 0px 7px;min-width:13px;height: 27px;border: 1px solid #1B7C1F;color:#04FC3E;float:left;cursor:pointer;font-size:13px;line-height:27px;}div.stylebuttonico{padding:4px 7px 0px 7px;height:23px;border:1px solid #1B7C1F;color:#04FC3E;float:left;cursor:pointer;font-size:18px;line-height:27px;}i.style-colors-ico{padding-top:6px;font-size:16px;}div.buttonPanel{display:flex;}</style>`);

/**
 * Replace value with another text
 * @param {string} value
 * @returns {string}
 */
function selectionReplacer(value) {}

/**
 * Replace selected text (or paste text at cursor) in `txtarea`
 * @param {HTMLTextAreaElement} txtarea
 * @param {selectionReplacer} selectionReplacer
 */
function replaceText(txtarea, selectionReplacer, start, end) {
  const scrollPos = txtarea.scrollTop;
  const strPos = start ?? txtarea.selectionStart;
  const endPos = end ?? txtarea.selectionEnd;
  const front = txtarea.value.substring(0, strPos);
  const back = txtarea.value.substring(endPos, txtarea.value.length);
  const text = selectionReplacer(txtarea.value.substring(strPos, endPos));
  txtarea.value = front + text + back;

  txtarea.selectionStart = strPos + text.length;
  txtarea.selectionEnd = strPos + text.length;
  txtarea.focus();
  txtarea.scrollTop = scrollPos;
}

// for each textarea attach toolbar
$("div.enPnl1 > textarea.textarea_blank").each((_, textarea) => {
  const content = buttons.map((x) => {
    const button = document.createElement("div");
    button.type = "button";
    button.title = x.title;
    button.className = x.content ? "stylebutton" : "stylebuttonico";
    button.innerHTML = x.content ?? `<i class="fas ${x.icon}"></i>`;
    button.onclick = x.onclick
      ? () => x.onclick(textarea)
      : () => replaceText(textarea, (selection) => x.template.replaceAll("$selection",selection || (x.emptyPlaceholder ?? "ТЕКСТ // ССЫЛКА")));
    return button;
  });

  const toolbar = document.createElement("div");
  toolbar.classList.add("buttonPanel");
  content.forEach((b) => toolbar.appendChild(b));
  // paste before parent 'div' of textarea
  /**
  <td width="100%" valign="top">
    Описание подсказки участнику:
    ---> here <---
    <div class="enPnl1 border_rad3" style="width:100%;">
      <textarea name="txtPenaltyComment" class="textarea_blank" style="width:100%;height:33px;">1</textarea>
    </div>
  </td>
   */
  const parent = textarea.parentNode.parentNode;
  parent.insertBefore(toolbar, textarea.parentNode);
});
