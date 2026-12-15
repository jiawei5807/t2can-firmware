import{w as e,y as t,a as o,_ as i,t as l,i as n,x as a}from"./styles-XdZATt8s.js";const s=e`
  <svg
    version="1.1"
    id="Capa_1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    x="0px"
    y="0px"
    viewBox="0 0 510.322 510.322"
    xml:space="preserve"
    style="width: 28px; vertical-align: middle;"
  >
    <g>
      <path
        style="fill:currentColor;"
        d="M429.064,159.505c0-0.151,0.086-1.057,0.086-1.057c0-75.282-61.261-136.521-136.543-136.521    c-52.244,0-97.867,30.587-120.753,76.339c-11.67-9.081-25.108-15.682-40.273-15.682c-37.166,0-67.387,30.199-67.387,67.387    c0,0,0.453,3.279,0.798,5.824C27.05,168.716,0,203.423,0,244.516c0,25.389,9.901,49.268,27.848,67.171    c17.968,17.99,41.804,27.869,67.193,27.869h130.244v46.83h-54.66l97.694,102.008l95.602-102.008h-54.66v-46.83H419.25    c50.174,0,91.072-40.855,91.072-90.986C510.3,201.827,474.428,164.639,429.064,159.505z M419.207,312.744H309.26v-55.545h-83.975    v55.545H95.019c-18.184,0-35.333-7.075-48.211-19.996c-12.878-12.878-19.953-30.005-19.953-48.189    c0-32.68,23.21-60.808,55.264-66.956l12.511-2.394l-2.092-14.431l-1.488-10.785c0-22.347,18.184-40.51,40.531-40.51    c13.266,0,25.691,6.514,33.305,17.408l15.229,21.873l8.52-25.303c15.013-44.652,56.796-74.656,103.906-74.656    c60.506,0,109.709,49.203,109.709,109.644l-1.337,25.712l15.121,0.302l3.149-0.086c35.419,0,64.216,28.797,64.216,64.216    C483.401,283.969,454.604,312.744,419.207,312.744z"
      />
    </g>
  </svg>
`;let r=class extends n{render(){const e=(()=>{var e,t;const o=window.navigator.userAgent,i=(null===(t=null===(e=window.navigator)||void 0===e?void 0:e.userAgentData)||void 0===t?void 0:t.platform)||window.navigator.platform;return-1!==["macOS","Macintosh","MacIntel","MacPPC","Mac68K"].indexOf(i)?"Mac OS":-1!==["iPhone","iPad","iPod"].indexOf(i)?"iOS":-1!==["Win32","Win64","Windows","WinCE"].indexOf(i)?"Windows":/Android/.test(o)?"Android":/Linux/.test(i)?"Linux":null})();return a`
      <ew-dialog open @closed=${this._handleClose}>
        <div slot="headline">没有选到串口</div>
        <div slot="content">
          <div>
            列表里没有你的板子。按下面四条依次排查，多数情况是线或 USB 口的问题。
          </div>
          <ol>
            <li>
              换一根<b>能传数据</b>的 USB-C 线。很多线只接了电源针脚，插上电脑一点反应都没有。
            </li>
            <li>
              换一个 USB 口，<b>直插电脑主板</b>，不要经过扩展坞或 Hub。
            </li>
            <li>
              看板子上的电源灯有没有亮。亮着说明供电正常，问题在数据线或端口。
            </li>
            <li>
              Windows 打开「设备管理器 → 端口 (COM 和 LPT)」，按看到的东西判断：
              <ul>
                <li>
                  看到 <code>USB JTAG/serial debug unit</code>：已经认到了，关掉这个窗口，刷新页面重来。
                </li>
                <li>
                  看到带黄色感叹号的 <code>CH340</code> / <code>CH341</code> / <code>CP210x</code>：这种才是缺驱动。装完把线拔掉重插，再刷新一次页面。
                  <a href="./tools.html" target="_blank" rel="noopener">驱动在本站下载（中文说明）</a>。</li>
                <li>
                  什么都找不到：回到第 1、2 条，仍然是线和口的问题，换根线再试。
                </li>
              </ul>
            </li>
          </ol>
        </div>
        <div slot="actions">
          ${this.doTryAgain?a`
                <ew-text-button @click=${this.close}>取消</ew-text-button>
                <ew-text-button @click=${this.tryAgain}>
                  重新选择
                </ew-text-button>
              `:a`
                <ew-text-button @click=${this.close}>关闭</ew-text-button>
              `}
        </div>
      </ew-dialog>
    `}tryAgain(){var e;this.close(),null===(e=this.doTryAgain)||void 0===e||e.call(this)}close(){this.shadowRoot.querySelector("ew-dialog").close()}async _handleClose(){this.parentNode.removeChild(this)}};r.styles=[t,o`
      li + li,
      li > ul {
        margin-top: 8px;
      }
      ul,
      ol {
        margin-bottom: 0;
        padding-left: 1.5em;
      }
      li code.block {
        display: block;
        margin: 0.5em 0;
      }
    `],r=i([l("ewt-no-port-picked-dialog")],r);const d=async e=>{const t=document.createElement("ewt-no-port-picked-dialog");return t.doTryAgain=e,document.body.append(t),!0};export{d as openNoPortPickedDialog};
