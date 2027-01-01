<style>
#google_translate_element {
  display: none;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 8px 24px 0;
  background-color: var(--vp-c-bg);
  overflow-x: auto;
}

/* 还原 Google 翻译条为单行紧凑布局，禁止换行 */
#google_translate_element .goog-te-gadget {
  display: flex !important;
  align-items: center;
  flex-wrap: nowrap !important;
  white-space: nowrap !important;
  gap: 6px;
  font-family: Arial, sans-serif !important;
  font-size: 11px !important;
  line-height: 1.2 !important;
  color: var(--vp-c-text-2) !important;
}

#google_translate_element .goog-te-gadget > div {
  display: inline-flex !important;
  align-items: center;
  flex-shrink: 0;
}

#google_translate_element .goog-te-gadget span {
  display: inline-flex !important;
  align-items: center;
  white-space: nowrap !important;
}

/* 关键：撤销 VitePress 的 img { display: block }，防止图标换行 */
#google_translate_element img {
  display: inline-block !important;
  vertical-align: middle !important;
  margin: 0 2px !important;
  max-width: none !important;
}

#google_translate_element a.goog-logo-link,
#google_translate_element a.goog-logo-link:visited {
  display: inline-flex !important;
  align-items: center;
  white-space: nowrap !important;
  color: var(--vp-c-text-2) !important;
  text-decoration: none !important;
  font-weight: bold !important;
}

/* 关键：还原浏览器原生复古下拉框样式（边框 + 箭头 + 背景） */
#google_translate_element select.goog-te-combo {
  appearance: auto !important;
  -webkit-appearance: menulist !important;
  -moz-appearance: menulist !important;
  display: inline-block !important;
  width: auto !important;
  min-width: 140px;
  max-width: 180px;
  height: 24px !important;
  margin: 0 !important;
  padding: 1px 4px !important;
  font-size: 13px !important;
  font-family: inherit !important;
  color: #000000 !important;
  background-color: #ffffff !important;
  border: 1px solid #767676 !important;
  border-radius: 3px !important;
  vertical-align: middle !important;
  cursor: pointer;
}

/* 防止翻译条与 VitePress 顶部导航栏重叠 */
#google_translate_element + .Layout .VPNav {
  position: sticky;
  top: 0;
}

@media (min-width: 960px) {
  #google_translate_element + .Layout .VPNavBar:not(.home) .content-body {
    background-color: var(--vp-c-bg);
  }
}
</style>
