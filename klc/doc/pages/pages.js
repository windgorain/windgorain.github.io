const CURRENT_PAGE_ID = current_id;
let pageList = [
        { id: "what_is_klc", title: "KLC是什么" },
        { id: "klc_compile", title: "编译KLC" },
        { id: "klc_load", title: "加载/卸载KLC" },
        { id: "klc_base_cmd", title: "KLC基础命令" },
        { id: "klc_load_spf", title: "加载SPF或.o文件" },
        { id: "klc_show_instance", title: "显示实例列表" },
        { id: "klc_run_cmd", title: "运行实例命令" },
        { id: "klc_unload_instance", title: "卸载实例" },
        { id: "samples", title: "示例说明" },
        { id: "apps", title: "APP说明" },
        { id: "pktgen", title: "pktgen: 内核发包工具" },
        { id: "doorbell", title: "doorbell: 门禁敲门系统" },
        { id: "dnsblock", title: "dnsblock: DNS请求阻断" },
        { id: "dnsdoctor", title: "dnsdoctor: 指定域名IP" },
        { id: "ipwlist", title: "ipwlist: IP白名单系统" },
        { id: "httpsniffer", title: "HTTP Sniffer" },
        { id: "sslsniffer", title: "SSL Sniffer" },
        { id: "snull", title: "snull" },
    ];

// 获取上一篇/下一篇
function getPrevNext() {
    const list = pageList;
    const index = list.findIndex(p => p.id === CURRENT_PAGE_ID);
    return {
        prev: index > 0 ? list[index - 1] : null,
        next: index < list.length - 1 ? list[index + 1] : null
    };
}

// 跳转页面（通知父框架）
function navigateTo(pageId) {
    window.parent.postMessage({ type: 'nav', page: pageId }, '*');
}

function goHome() {
    navigateTo('what_is_mgw');
}

// 渲染导航
function renderNav() {
    const { prev, next } = getPrevNext();
    const prevLink = document.getElementById('prevLink');
    const nextLink = document.getElementById('nextLink');
    
    if (prevLink) {
        if (prev) {
            prevLink.textContent = `← ${prev.title}`;
            prevLink.onclick = () => navigateTo(prev.id);
        } else {
            prevLink.textContent = '无';
            prevLink.style.color = '#cbd5e1';
            prevLink.style.cursor = 'default';
            prevLink.onclick = null;
        }
    }
    
    if (nextLink) {
        if (next) {
            nextLink.textContent = `${next.title} →`;
            nextLink.onclick = () => navigateTo(next.id);
        } else {
            nextLink.textContent = '无';
            nextLink.style.color = '#cbd5e1';
            nextLink.style.cursor = 'default';
            nextLink.onclick = null;
        }
    }
}

renderNav();

