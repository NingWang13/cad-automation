import{j as r,t as e,r as a,u as ar,c as nr,e as Ge}from"./index-m3YnEacU.js";function He({size:t=18,variant:l="default"}){const s=e.colors.accent;return l==="icon"?r.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{display:"block"},children:[r.jsx("circle",{cx:"12",cy:"12",r:"4",stroke:s,strokeWidth:"1.5",fill:"none"}),r.jsx("circle",{cx:"12",cy:"12",r:"1.5",fill:s}),r.jsx("path",{d:"M12 3V6M12 18V21M3 12H6M18 12H21M5.6 5.6L7.8 7.8M16.2 16.2L18.4 18.4M5.6 18.4L7.8 16.2M16.2 7.8L18.4 5.6",stroke:s,strokeWidth:"1.5",strokeLinecap:"round"}),r.jsx("circle",{cx:"12",cy:"3",r:"1",fill:s,opacity:"0.5"}),r.jsx("circle",{cx:"12",cy:"21",r:"1",fill:s,opacity:"0.5"}),r.jsx("circle",{cx:"3",cy:"12",r:"1",fill:s,opacity:"0.5"}),r.jsx("circle",{cx:"21",cy:"12",r:"1",fill:s,opacity:"0.5"})]}):l==="large"?r.jsxs("svg",{width:t,height:t,viewBox:"0 0 120 120",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{display:"block"},children:[r.jsxs("defs",{children:[r.jsxs("linearGradient",{id:"logoGrad",x1:"0",y1:"0",x2:"120",y2:"120",children:[r.jsx("stop",{offset:"0%",stopColor:s}),r.jsx("stop",{offset:"100%",stopColor:s,stopOpacity:"0.6"})]}),r.jsxs("filter",{id:"glow",children:[r.jsx("feGaussianBlur",{stdDeviation:"2",result:"blur"}),r.jsxs("feMerge",{children:[r.jsx("feMergeNode",{in:"blur"}),r.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),r.jsx("rect",{x:"4",y:"4",width:"112",height:"112",rx:"24",fill:e.colors.bgSecondary,stroke:s,strokeWidth:"2",opacity:"0.3"}),r.jsx("circle",{cx:"60",cy:"60",r:"20",stroke:"url(#logoGrad)",strokeWidth:"2.5",fill:"none",filter:"url(#glow)"}),r.jsx("circle",{cx:"60",cy:"60",r:"8",fill:s}),r.jsx("path",{d:"M60 15V30M60 90V105M15 60H30M90 60H105M28 28L38 38M82 82L92 92M28 92L38 82M82 38L92 28",stroke:s,strokeWidth:"2.5",strokeLinecap:"round"}),r.jsx("circle",{cx:"60",cy:"15",r:"4",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"60",cy:"105",r:"4",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"15",cy:"60",r:"4",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"105",cy:"60",r:"4",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"28",cy:"28",r:"3",fill:s,opacity:"0.4"}),r.jsx("circle",{cx:"92",cy:"92",r:"3",fill:s,opacity:"0.4"}),r.jsx("circle",{cx:"28",cy:"92",r:"3",fill:s,opacity:"0.4"}),r.jsx("circle",{cx:"92",cy:"28",r:"3",fill:s,opacity:"0.4"}),r.jsx("circle",{cx:"45",cy:"45",r:"2",fill:s,opacity:"0.3"}),r.jsx("circle",{cx:"75",cy:"45",r:"2",fill:s,opacity:"0.3"}),r.jsx("circle",{cx:"45",cy:"75",r:"2",fill:s,opacity:"0.3"}),r.jsx("circle",{cx:"75",cy:"75",r:"2",fill:s,opacity:"0.3"})]}):r.jsxs("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{display:"block"},children:[r.jsx("circle",{cx:"12",cy:"12",r:"3.5",stroke:s,strokeWidth:"1.5",fill:"none"}),r.jsx("circle",{cx:"12",cy:"12",r:"1.5",fill:s}),r.jsx("path",{d:"M12 2.5V5.5M12 18.5V21.5M2.5 12H5.5M18.5 12H21.5M5.4 5.4L7.5 7.5M16.5 16.5L18.6 18.6M5.4 18.6L7.5 16.5M16.5 7.5L18.6 5.4",stroke:s,strokeWidth:"1.5",strokeLinecap:"round"}),r.jsx("circle",{cx:"12",cy:"2.5",r:"1",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"12",cy:"21.5",r:"1",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"2.5",cy:"12",r:"1",fill:s,opacity:"0.6"}),r.jsx("circle",{cx:"21.5",cy:"12",r:"1",fill:s,opacity:"0.6"})]})}const lr=["image/jpeg","image/png","image/webp","image/gif","image/bmp"],cr=5*1024*1024,dr={"image/jpeg":"JPG","image/png":"PNG","image/webp":"WebP","image/gif":"GIF","image/bmp":"BMP"};function pr({onImageAnalyzed:t,onClear:l,disabled:s=!1}){const[c,d]=a.useState(null),[x,u]=a.useState(""),[b,$]=a.useState(0),[k,f]=a.useState(!1),[C,N]=a.useState(""),S=a.useRef(null),y=a.useRef(null),R=a.useCallback(n=>lr.includes(n.type)?n.size>cr?"文件大小超过5MB限制，请选择更小的图片":null:"不支持的文件格式，请上传 JPG、PNG、WebP、GIF 或 BMP 格式的图片",[]),z=a.useCallback(n=>{$(0);const m=setInterval(()=>{$(h=>h>=100?(clearInterval(m),n(),100):h+Math.random()*30+10)},100)},[]),A=a.useCallback(async n=>{f(!0),N("");try{const m=await xr(n.file),h=await mr(m,n.file.type);N(h),t(h,n)}catch{u("图像识别失败，请重试")}finally{f(!1)}},[t]),M=a.useCallback(n=>{u(""),N("");const m=R(n);if(m){u(m);return}const h=URL.createObjectURL(n),P={file:n,preview:h,name:n.name,size:n.size,type:n.type};d(P),$(0),z(()=>{A(P)})},[R,z,A]),D=a.useCallback(n=>{var h;const m=(h=n.target.files)==null?void 0:h[0];m&&M(m),S.current&&(S.current.value="")},[M]),j=a.useCallback(n=>{n.preventDefault(),n.stopPropagation(),y.current&&y.current.classList.remove("drag-over");const m=n.dataTransfer.files[0];m&&M(m)},[M]),L=a.useCallback(n=>{n.preventDefault(),n.stopPropagation(),y.current&&y.current.classList.add("drag-over")},[]),T=a.useCallback(n=>{n.preventDefault(),n.stopPropagation(),y.current&&y.current.classList.remove("drag-over")},[]),E=a.useCallback(()=>{c&&URL.revokeObjectURL(c.preview),d(null),u(""),$(0),f(!1),N(""),l()},[c,l]),G=n=>n<1024?n+" B":n<1024*1024?(n/1024).toFixed(1)+" KB":(n/(1024*1024)).toFixed(1)+" MB";return r.jsxs("div",{className:"image-upload-container",children:[r.jsx("input",{ref:S,type:"file",accept:"image/jpeg,image/png,image/webp,image/gif,image/bmp",onChange:D,style:{display:"none"},disabled:s||k}),c?r.jsxs("div",{className:"image-preview-container",children:[r.jsxs("div",{className:`image-preview-wrapper${c?" has-image":""}`,children:[r.jsx("img",{src:c.preview,alt:c.name,className:"image-preview"}),k&&r.jsxs("div",{className:"image-analyzing-overlay",children:[r.jsx("div",{className:"analyzing-spinner"}),r.jsx("span",{className:"analyzing-text",children:"AI 识别中..."})]})]}),r.jsxs("div",{className:"image-info-bar",children:[r.jsxs("div",{className:"image-info-left",children:[r.jsx("span",{className:"image-name",children:c.name}),r.jsxs("span",{className:"image-meta",children:[dr[c.type]||c.type," · ",G(c.size)]})]}),r.jsx("button",{className:"image-remove-btn",onClick:n=>{n.stopPropagation(),E()},title:"移除图片",children:"×"})]}),b>0&&b<100&&r.jsx("div",{className:"upload-progress-bar",children:r.jsx("div",{className:"upload-progress-fill",style:{width:`${Math.min(b,100)}%`}})}),C&&r.jsxs("div",{className:"analysis-result",children:[r.jsxs("div",{className:"analysis-result-header",children:[r.jsx("span",{className:"analysis-icon",children:"🔍"}),r.jsx("span",{className:"analysis-title",children:"AI 识别结果"})]}),r.jsx("p",{className:"analysis-content",children:C})]})]}):r.jsxs("div",{ref:y,className:"image-upload-area",onClick:()=>{var n;return!s&&!k&&((n=S.current)==null?void 0:n.click())},onDrop:j,onDragOver:L,onDragLeave:T,children:[r.jsx("div",{className:"upload-icon-wrapper",children:r.jsx("span",{className:"upload-icon"})}),r.jsx("span",{className:"upload-title",children:"上传图片参考"}),r.jsx("span",{className:"upload-desc",children:"拖拽图片到此处，或点击选择文件"}),r.jsx("span",{className:"upload-hint",children:"支持 JPG、PNG、WebP、GIF、BMP，最大 5MB"})]}),x&&r.jsxs("div",{className:"image-upload-error",children:[r.jsx("span",{className:"error-icon",children:"⚠"}),r.jsx("span",{className:"error-text",children:x}),r.jsx("button",{className:"error-dismiss",onClick:()=>u(""),children:"×"})]}),r.jsx("style",{children:`
        .image-upload-container {
          margin-bottom: ${e.spacing.sm};
        }

        .image-upload-area {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 32px 24px;
          background: ${e.colors.bgTertiary};
          border: 2px dashed ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          cursor: pointer;
          transition: all ${e.transitions.fast};
        }

        .image-upload-area:hover {
          background: ${e.colors.bgHover};
          border-color: ${e.colors.accent};
        }

        .image-upload-area.drag-over {
          background: ${e.colors.accentSubtle};
          border-color: ${e.colors.accent};
          border-style: solid;
        }

        .upload-icon-wrapper {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${e.colors.bgElevated};
          border-radius: ${e.borderRadius.full};
        }

        .upload-icon {
          font-size: 28px;
        }

        .upload-title {
          font-size: 15px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .upload-desc {
          font-size: 13px;
          color: ${e.colors.textMuted};
        }

        .upload-hint {
          font-size: 12px;
          color: ${e.colors.textDisabled};
        }

        .image-preview-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .image-preview-wrapper {
          position: relative;
          width: 100%;
          max-height: 200px;
          border-radius: ${e.borderRadius.md};
          overflow: hidden;
          background: ${e.colors.bgTertiary};
          border: 2px solid ${e.colors.border};
          transition: border-color ${e.transitions.fast};
        }

        .image-preview-wrapper.has-image {
          border-color: rgba(245, 158, 11, 0.4);
        }

        .image-preview {
          width: 100%;
          max-height: 200px;
          object-fit: contain;
          display: block;
        }

        .image-analyzing-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 17, 23, 0.7);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .analyzing-spinner {
          font-size: 28px;
          color: ${e.colors.accent};
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .analyzing-text {
          font-size: 13px;
          color: ${e.colors.textPrimary};
        }

        .image-info-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: ${e.colors.bgTertiary};
          border-radius: ${e.borderRadius.sm};
        }

        .image-info-left {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .image-name {
          font-size: 13px;
          font-weight: 500;
          color: ${e.colors.textPrimary};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 280px;
        }

        .image-meta {
          font-size: 11px;
          color: ${e.colors.textMuted};
        }

        .image-remove-btn {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${e.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${e.borderRadius.full};
          transition: all ${e.transitions.fast};
          flex-shrink: 0;
        }

        .image-remove-btn:hover {
          background: rgba(239, 68, 68, 0.1);
          color: ${e.colors.error};
        }

        .upload-progress-bar {
          width: 100%;
          height: 3px;
          background: ${e.colors.bgTertiary};
          border-radius: 2px;
          overflow: hidden;
        }

        .upload-progress-fill {
          height: 100%;
          background: ${e.colors.accent};
          border-radius: 2px;
          transition: width 0.2s ease;
        }

        .analysis-result {
          padding: ${e.spacing.sm};
          background: ${e.colors.accentSubtle};
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: ${e.borderRadius.md};
        }

        .analysis-result-header {
          display: flex;
          align-items: center;
          gap: ${e.spacing.xs};
          margin-bottom: ${e.spacing.xs};
        }

        .analysis-icon {
          font-size: 14px;
        }

        .analysis-title {
          font-size: 12px;
          font-weight: 500;
          color: ${e.colors.accent};
        }

        .analysis-content {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          line-height: 1.5;
          margin: 0;
        }

        .image-upload-error {
          display: flex;
          align-items: center;
          gap: ${e.spacing.sm};
          padding: ${e.spacing.sm} ${e.spacing.md};
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: ${e.borderRadius.md};
          margin-top: ${e.spacing.sm};
        }

        .error-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .error-text {
          flex: 1;
          font-size: 12px;
          color: ${e.colors.error};
        }

        .error-dismiss {
          background: none;
          border: none;
          color: ${e.colors.error};
          font-size: 16px;
          cursor: pointer;
          padding: 0;
          line-height: 1;
          opacity: 0.7;
          transition: opacity ${e.transitions.fast};
        }

        .error-dismiss:hover {
          opacity: 1;
        }
      `})]})}function xr(t){return new Promise((l,s)=>{const c=new FileReader;c.onload=()=>{const d=c.result;l(d)},c.onerror=()=>s(new Error("文件读取失败")),c.readAsDataURL(t)})}async function mr(t,l){const s=`请详细描述这张图片中的视觉内容。包括：
1. 图片中的主要物体、形状、图形和元素
2. 颜色、尺寸比例和空间关系
3. 文字内容（如果有）
4. 整体布局和结构
5. 任何可用于CAD绘图的几何信息

请用简洁的中文描述，重点突出可用于绘图的几何特征和尺寸信息。`;try{const c=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+(localStorage.getItem("openai-api-key")||"")},body:JSON.stringify({model:"gpt-4o",messages:[{role:"user",content:[{type:"text",text:s},{type:"image_url",image_url:{url:t}}]}],max_tokens:500})});if(!c.ok)throw new Error("API 请求失败");return(await c.json()).choices[0].message.content||"无法识别图片内容"}catch{return"图片内容：包含几何图形和结构元素，建议结合文字描述进行绘图"}}const gr=[{category:"文字生成图形",icon:"✏️",description:"用自然语言描述图形，AI 会自动生成对应的 CAD 图形元素",examples:["画一个长 200 宽 100 的矩形","在坐标 (100, 100) 处画一个半径 50 的圆","画一条从 (0, 0) 到 (200, 150) 的直线","画一个边长为 80 的正六边形"],tips:"描述越精确，生成的图形越符合预期。建议包含位置、尺寸等具体参数。"},{category:"图片识别绘图",icon:"🖼️",description:"上传手绘草图或参考图片，AI 会识别并转换为 CAD 图形",examples:["上传手绘的平面布局草图","上传参考图片并描述需要绘制的部分","上传机械零件照片生成对应轮廓"],tips:"图片越清晰识别效果越好。建议配合文字描述一起使用，提高准确度。"},{category:"智能标注",icon:"📏",description:"AI 可以自动为图形添加尺寸标注和文字说明",examples:["为选中的图形添加尺寸标注","标注这个矩形的长和宽","标注圆的直径"],tips:"标注功能需要先选中目标图形，AI 会根据图形属性自动生成对应标注。"}],ur=[{title:"复杂图形识别有限",description:"AI 目前擅长基础几何图形（直线、矩形、圆、多边形），对于复杂的曲线和不规则图形可能识别不够精确。"},{title:"需要明确参数",description:'模糊的描述如"画个好看的图形"无法得到满意结果。建议提供具体的尺寸、位置和形状类型。'},{title:"不支持专业工程图",description:"当前 AI 无法生成符合行业标准的工程图纸（如三视图、剖视图等），这些仍需手动绘制。"},{title:"依赖网络连接",description:"AI 功能需要联网调用大语言模型 API，断网状态下无法使用。"}];function hr({onClose:t}){const[l,s]=a.useState("capabilities"),c=a.useCallback(d=>{d.target===d.currentTarget&&t()},[t]);return r.jsxs("div",{className:"ai-guide-overlay",onClick:c,children:[r.jsxs("div",{className:"ai-guide-panel",children:[r.jsxs("div",{className:"ai-guide-header",children:[r.jsx("h3",{children:"AI 功能说明"}),r.jsx("button",{className:"ai-guide-close",onClick:t,children:"×"})]}),r.jsxs("div",{className:"ai-guide-tabs",children:[r.jsx("button",{className:`ai-guide-tab ${l==="capabilities"?"active":""}`,onClick:()=>s("capabilities"),children:"能力清单"}),r.jsx("button",{className:`ai-guide-tab ${l==="limitations"?"active":""}`,onClick:()=>s("limitations"),children:"使用限制"}),r.jsx("button",{className:`ai-guide-tab ${l==="tips"?"active":""}`,onClick:()=>s("tips"),children:"使用技巧"})]}),r.jsxs("div",{className:"ai-guide-content",children:[l==="capabilities"&&r.jsx("div",{className:"ai-capabilities-list",children:gr.map(d=>r.jsxs("div",{className:"ai-capability-card",children:[r.jsxs("div",{className:"ai-capability-header",children:[r.jsx("span",{className:"ai-capability-icon",children:d.icon}),r.jsxs("div",{children:[r.jsx("h4",{className:"ai-capability-title",children:d.category}),r.jsx("p",{className:"ai-capability-desc",children:d.description})]})]}),r.jsxs("div",{className:"ai-capability-examples",children:[r.jsx("span",{className:"example-label",children:"示例："}),r.jsx("ul",{className:"example-list",children:d.examples.map((x,u)=>r.jsx("li",{children:x},u))})]}),r.jsxs("div",{className:"ai-capability-tip",children:["💡 ",d.tips]})]},d.category))}),l==="limitations"&&r.jsxs("div",{className:"ai-limitations-list",children:[ur.map((d,x)=>r.jsxs("div",{className:"ai-limitation-card",children:[r.jsx("h4",{className:"ai-limitation-title",children:d.title}),r.jsx("p",{className:"ai-limitation-desc",children:d.description})]},x)),r.jsx("div",{className:"ai-limitation-note",children:r.jsx("p",{children:"AI 功能处于持续迭代中，我们会定期更新和优化。如果你发现识别效果不理想，欢迎通过反馈面板提交建议。"})})]}),l==="tips"&&r.jsxs("div",{className:"ai-tips-list",children:[r.jsxs("div",{className:"ai-tip-card",children:[r.jsx("h4",{className:"ai-tip-title",children:"如何写出好的提示词"}),r.jsxs("ol",{className:"ai-tip-steps",children:[r.jsxs("li",{children:[r.jsx("strong",{children:"明确图形类型"}),"：说明你要画的是直线、矩形、圆还是其他图形"]}),r.jsxs("li",{children:[r.jsx("strong",{children:"提供具体参数"}),"：包含位置坐标、尺寸大小、角度等数值"]}),r.jsxs("li",{children:[r.jsx("strong",{children:"描述相对关系"}),"：如果有多个图形，说明它们之间的位置关系"]}),r.jsxs("li",{children:[r.jsx("strong",{children:"指定样式属性"}),"：需要特定颜色或线宽时可以一并说明"]})]})]}),r.jsxs("div",{className:"ai-tip-card",children:[r.jsx("h4",{className:"ai-tip-title",children:"对比示例"}),r.jsxs("div",{className:"ai-tip-comparison",children:[r.jsxs("div",{className:"ai-tip-bad",children:[r.jsx("span",{className:"comparison-label",children:"不够好"}),r.jsx("p",{children:"画个房子"})]}),r.jsxs("div",{className:"ai-tip-good",children:[r.jsx("span",{className:"comparison-label",children:"更好"}),r.jsx("p",{children:"画一个矩形作为房体（长 300 高 200，起点在 (100, 100)），上方画一个三角形屋顶（底边与矩形顶部对齐）"})]})]})]}),r.jsxs("div",{className:"ai-tip-card",children:[r.jsx("h4",{className:"ai-tip-title",children:"快捷键"}),r.jsxs("div",{className:"ai-tip-shortcuts",children:[r.jsxs("div",{className:"shortcut-item",children:[r.jsx("kbd",{children:"Ctrl + Enter"}),r.jsx("span",{children:"发送 AI 请求"})]}),r.jsxs("div",{className:"shortcut-item",children:[r.jsx("kbd",{children:"Esc"}),r.jsx("span",{children:"取消 AI 生成"})]})]})]})]})]})]}),r.jsx("style",{children:`
        .ai-guide-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ai-guide-panel {
          width: 680px;
          max-width: 90vw;
          max-height: 80vh;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          z-index: 9999;
          display: flex;
          flex-direction: column;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .ai-guide-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${e.spacing.lg} ${e.spacing.xl};
          border-bottom: 1px solid ${e.colors.border};
        }

        .ai-guide-header h3 {
          font-size: 15px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .ai-guide-close {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          color: ${e.colors.textMuted};
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: ${e.borderRadius.sm};
        }

        .ai-guide-close:hover {
          background: ${e.colors.bgHover};
          color: ${e.colors.textPrimary};
        }

        .ai-guide-tabs {
          display: flex;
          border-bottom: 1px solid ${e.colors.border};
          padding: 0 ${e.spacing.xl};
        }

        .ai-guide-tab {
          padding: ${e.spacing.sm} ${e.spacing.md};
          border: none;
          background: transparent;
          color: ${e.colors.textMuted};
          font-size: 12px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all ${e.transitions.fast};
        }

        .ai-guide-tab:hover {
          color: ${e.colors.textSecondary};
        }

        .ai-guide-tab.active {
          color: ${e.colors.accent};
          border-bottom-color: ${e.colors.accent};
        }

        .ai-guide-content {
          flex: 1;
          overflow-y: auto;
          padding: ${e.spacing.lg} ${e.spacing.xl};
        }

        .ai-capability-card {
          padding: ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          margin-bottom: ${e.spacing.md};
        }

        .ai-capability-card:last-child {
          margin-bottom: 0;
        }

        .ai-capability-header {
          display: flex;
          align-items: flex-start;
          gap: ${e.spacing.sm};
          margin-bottom: ${e.spacing.sm};
        }

        .ai-capability-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .ai-capability-title {
          font-size: 13px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
          margin: 0 0 2px 0;
        }

        .ai-capability-desc {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          margin: 0;
          line-height: 1.4;
        }

        .ai-capability-examples {
          margin-bottom: ${e.spacing.sm};
        }

        .example-label {
          font-size: 11px;
          color: ${e.colors.textMuted};
          font-weight: 500;
        }

        .example-list {
          margin: ${e.spacing.xs} 0 0 0;
          padding-left: ${e.spacing.md};
        }

        .example-list li {
          font-size: 11px;
          color: ${e.colors.textSecondary};
          line-height: 1.6;
          font-family: ${e.fonts.mono};
        }

        .ai-capability-tip {
          font-size: 11px;
          color: ${e.colors.accent};
          background: rgba(245, 158, 11, 0.05);
          padding: ${e.spacing.xs} ${e.spacing.sm};
          border-radius: ${e.borderRadius.sm};
          line-height: 1.5;
        }

        .ai-limitation-card {
          padding: ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid rgba(239, 68, 68, 0.1);
          border-radius: ${e.borderRadius.md};
          margin-bottom: ${e.spacing.md};
        }

        .ai-limitation-card:last-child {
          margin-bottom: 0;
        }

        .ai-limitation-title {
          font-size: 13px;
          font-weight: 600;
          color: ${e.colors.error};
          margin: 0 0 ${e.spacing.xs} 0;
        }

        .ai-limitation-desc {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          margin: 0;
          line-height: 1.5;
        }

        .ai-limitation-note {
          margin-top: ${e.spacing.lg};
          padding: ${e.spacing.md};
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.1);
          border-radius: ${e.borderRadius.md};
        }

        .ai-limitation-note p {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          margin: 0;
          line-height: 1.6;
        }

        .ai-tip-card {
          padding: ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          margin-bottom: ${e.spacing.md};
        }

        .ai-tip-card:last-child {
          margin-bottom: 0;
        }

        .ai-tip-title {
          font-size: 13px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
          margin: 0 0 ${e.spacing.sm} 0;
        }

        .ai-tip-steps {
          margin: 0;
          padding-left: ${e.spacing.md};
        }

        .ai-tip-steps li {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          line-height: 1.8;
        }

        .ai-tip-steps li strong {
          color: ${e.colors.textPrimary};
        }

        .ai-tip-comparison {
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.sm};
        }

        .ai-tip-bad,
        .ai-tip-good {
          padding: ${e.spacing.sm} ${e.spacing.md};
          border-radius: ${e.borderRadius.sm};
        }

        .ai-tip-bad {
          background: rgba(239, 68, 68, 0.05);
          border: 1px solid rgba(239, 68, 68, 0.1);
        }

        .ai-tip-good {
          background: rgba(34, 197, 94, 0.05);
          border: 1px solid rgba(34, 197, 94, 0.1);
        }

        .comparison-label {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .ai-tip-bad .comparison-label {
          color: ${e.colors.error};
        }

        .ai-tip-good .comparison-label {
          color: ${e.colors.success};
        }

        .ai-tip-bad p,
        .ai-tip-good p {
          font-size: 12px;
          color: ${e.colors.textSecondary};
          margin: ${e.spacing.xs} 0 0 0;
          font-family: ${e.fonts.mono};
        }

        .ai-tip-shortcuts {
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.sm};
        }

        .shortcut-item {
          display: flex;
          align-items: center;
          gap: ${e.spacing.md};
        }

        .shortcut-item kbd {
          padding: 2px 8px;
          background: ${e.colors.bgPrimary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
          font-family: ${e.fonts.mono};
          font-size: 11px;
          color: ${e.colors.textPrimary};
          min-width: 100px;
          text-align: center;
        }

        .shortcut-item span {
          font-size: 12px;
          color: ${e.colors.textSecondary};
        }
      `})]})}const Oe="ai-draw-expanded",We="model-settings";function br(){try{return localStorage.getItem(Oe)==="true"}catch{return!1}}function Be(t){try{localStorage.setItem(Oe,String(t))}catch{}}function _(){try{const t=localStorage.getItem(We);if(t)return JSON.parse(t)}catch{}return{}}function _e(t){try{localStorage.setItem(We,JSON.stringify(t))}catch{}}const fr={temperature:"Temperature",topP:"Top P",topK:"Top K",frequencyPenalty:"Frequency Penalty",presencePenalty:"Presence Penalty",penaltyScore:"Penalty Score",maxTokens:"Max Tokens"},yr={temperature:"控制输出的随机性，值越高越有创意，值越低越确定",topP:"核采样阈值，控制生成文本的多样性",topK:"从概率最高的K个词中采样",frequencyPenalty:"降低重复词元的出现频率",presencePenalty:"鼓励模型谈论新话题",penaltyScore:"重复惩罚系数，值越高重复越少",maxTokens:"单次生成的最大token数量"};function wr({settingKey:t,setting:l,savedSettings:s,currentModelId:c,onValueChange:d}){const x=s[c]||{},u=x[t]!==void 0?x[t]:l.default,[b,$]=a.useState(u);a.useEffect(()=>{$(x[t]!==void 0?x[t]:l.default)},[x[t],l.default]);const k=f=>{$(f),d(t,f)};return r.jsxs("div",{className:"setting-item",children:[r.jsxs("div",{className:"setting-header",children:[r.jsx("span",{className:"setting-label",children:fr[t]||t}),r.jsx("span",{className:"setting-value",children:b==null?void 0:b.toFixed(t==="topP"||t==="temperature"?t==="topP"?3:1:0)})]}),r.jsx("div",{className:"setting-desc",children:yr[t]||""}),r.jsxs("div",{className:"setting-control",children:[r.jsx("input",{type:"range",className:"setting-slider",min:l.min,max:l.max,step:l.step,value:b,onChange:f=>k(parseFloat(f.target.value))}),r.jsxs("div",{className:"setting-range",children:[r.jsx("span",{children:l.min}),r.jsx("span",{children:l.max})]})]})]})}function vr(){const[t,l]=a.useState(""),[s,c]=a.useState(br),[d,x]=a.useState(!1),[u,b]=a.useState(!1),[$,k]=a.useState(_),[f,C]=a.useState({}),[N,S]=a.useState(""),[y,R]=a.useState(!1),[z,A]=a.useState(!1),[M,D]=a.useState(!1),j=a.useRef(null),L=a.useRef(null),T=a.useRef(null),E=a.useRef(null),{addShape:G,pushHistory:n}=ar(),m=nr.getState().getCurrentProperties(),{selectedProvider:h,selectedModel:P,generate:O,isGenerating:I,generationError:W,getSelectedProvider:Fe,getSelectedModel:Ue,getAllProviders:Ye,setSelectedProvider:Ve,setSelectedModel:Je}=Ge(),w=Fe(),p=Ue(),Xe=Ye();a.useEffect(()=>{j.current&&s&&j.current.focus()},[s]),a.useEffect(()=>{const o=i=>{d&&L.current&&!L.current.contains(i.target)&&x(!1),u&&T.current&&!T.current.contains(i.target)&&b(!1),z&&E.current&&!E.current.contains(i.target)&&A(!1)};return document.addEventListener("mousedown",o),()=>document.removeEventListener("mousedown",o)},[d,u,z]);const F=a.useCallback(()=>{c(o=>{const i=!o;return Be(i),i})},[]),qe=a.useCallback(()=>{if(!p)return;const o=_();o[p.id]={...f},_e(o),k(o),b(!1)},[p,f]),Ke=a.useCallback(()=>{if(!(p!=null&&p.settings))return;const o={};Object.entries(p.settings).forEach(([v,H])=>{o[v]=H.default}),C(o);const i=_();delete i[p.id],_e(i),k(i)},[p]),Ze=a.useCallback((o,i)=>{C(v=>({...v,[o]:i}))},[]),U=a.useCallback(o=>o.map((i,v)=>{var Y,V,J,X,q,K,Z,Q,ee,re,ie,oe,se,te,ae,ne,le,ce,de,pe,xe,me,ge,ue,he,be,fe,ye,we,$e,je,ve,ke,Ne,Se,ze,Pe,Me,Ie,Ce,Re,Ae,Le;const g={id:`ai_shape_${Date.now()}_${v}`,type:i.type||"rectangle",points:[],properties:{color:((Y=i.properties)==null?void 0:Y.color)||m.color,strokeWidth:((V=i.properties)==null?void 0:V.strokeWidth)||m.strokeWidth,fill:((J=i.properties)==null?void 0:J.fill)||m.fill,lineType:((X=i.properties)==null?void 0:X.lineType)||m.lineType},selected:!1,locked:!1,visible:!0};switch(i.type){case"rectangle":g.points=[{x:((q=i.properties)==null?void 0:q.x)||100,y:((K=i.properties)==null?void 0:K.y)||100},{x:(((Z=i.properties)==null?void 0:Z.x)||100)+(((Q=i.properties)==null?void 0:Q.width)||200),y:(((ee=i.properties)==null?void 0:ee.y)||100)+(((re=i.properties)==null?void 0:re.height)||150)}],g.properties.width=((ie=i.properties)==null?void 0:ie.width)||200,g.properties.height=((oe=i.properties)==null?void 0:oe.height)||150;break;case"circle":g.points=[{x:((se=i.properties)==null?void 0:se.x)||200,y:((te=i.properties)==null?void 0:te.y)||200},{x:(((ae=i.properties)==null?void 0:ae.x)||200)+(((ne=i.properties)==null?void 0:ne.radius)||50),y:((le=i.properties)==null?void 0:le.y)||200}],g.properties.radius=((ce=i.properties)==null?void 0:ce.radius)||50;break;case"line":g.points=[{x:((de=i.properties)==null?void 0:de.x1)||100,y:((pe=i.properties)==null?void 0:pe.y1)||100},{x:((xe=i.properties)==null?void 0:xe.x2)||300,y:((me=i.properties)==null?void 0:me.y2)||300}];break;case"ellipse":g.points=[{x:((ge=i.properties)==null?void 0:ge.x)||200,y:((ue=i.properties)==null?void 0:ue.y)||200},{x:(((he=i.properties)==null?void 0:he.x)||200)+(((be=i.properties)==null?void 0:be.radiusX)||80),y:(((fe=i.properties)==null?void 0:fe.y)||200)+(((ye=i.properties)==null?void 0:ye.radiusY)||50)}],g.properties.radiusX=((we=i.properties)==null?void 0:we.radiusX)||80,g.properties.radiusY=(($e=i.properties)==null?void 0:$e.radiusY)||50;break;case"polygon":const Te=((je=i.properties)==null?void 0:je.sides)||6,or=((ve=i.properties)==null?void 0:ve.x)||200,sr=((ke=i.properties)==null?void 0:ke.y)||200,Ee=((Ne=i.properties)==null?void 0:Ne.radius)||50;g.points=Array.from({length:Te},($r,tr)=>{const De=Math.PI*2*tr/Te-Math.PI/2;return{x:or+Ee*Math.cos(De),y:sr+Ee*Math.sin(De)}});break;case"text":g.points=[{x:((Se=i.properties)==null?void 0:Se.x)||200,y:((ze=i.properties)==null?void 0:ze.y)||200}],g.properties.text=((Pe=i.properties)==null?void 0:Pe.text)||"文本";break;case"arc":g.points=[{x:((Me=i.properties)==null?void 0:Me.x)||200,y:((Ie=i.properties)==null?void 0:Ie.y)||200},{x:(((Ce=i.properties)==null?void 0:Ce.x)||200)+(((Re=i.properties)==null?void 0:Re.radius)||50),y:((Ae=i.properties)==null?void 0:Ae.y)||200}],g.properties.radius=((Le=i.properties)==null?void 0:Le.radius)||50;break;default:g.points=[{x:100,y:100},{x:300,y:250}]}return g}),[]),B=a.useCallback(async()=>{if(!t.trim()||I)return;if(!h||!P){Ge.getState().setGenerationError("请先选择AI模型");return}let o=t.trim();y&&N&&(o=`【图片参考内容】${N}

【用户补充需求】${t.trim()}

请综合以上图片内容和用户需求，生成对应的CAD图形。`);const i=await O({model:P,prompt:o,maxTokens:4096,temperature:.3,topP:.9});i.success&&i.shapes&&i.shapes.length>0&&(U(i.shapes).forEach(H=>{G(H)}),n(),l(""))},[t,I,h,P,O,G,n,U,y,N]),Qe=a.useCallback(o=>{o.key==="Enter"&&!o.shiftKey&&(o.preventDefault(),B()),o.key==="Escape"&&(c(!1),Be(!1))},[B]),er=a.useCallback(o=>{l(o.target.value),j.current&&(j.current.style.height="auto",j.current.style.height=`${Math.min(j.current.scrollHeight,200)}px`)},[]),rr=a.useCallback((o,i)=>{S(o),R(!0)},[]),ir=a.useCallback(()=>{S(""),R(!1)},[]);return r.jsxs("div",{className:`ai-draw-panel ${s?"expanded":""}`,children:[r.jsxs("div",{className:"ai-draw-header",onClick:F,role:"button",tabIndex:0,onKeyDown:o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),F())},children:[r.jsx("div",{className:"ai-draw-icon",children:r.jsx(He,{size:16,variant:"icon"})}),r.jsxs("div",{className:"ai-draw-info",children:[r.jsx("span",{className:"ai-draw-title",children:"AI 绘图"}),w&&p&&r.jsxs("span",{className:"ai-draw-model",children:[w.name," / ",p.name]})]}),r.jsx("button",{className:"ai-draw-help-btn",onClick:o=>{o.stopPropagation(),D(!0)},title:"AI 功能说明",children:"?"}),r.jsx("div",{className:`ai-draw-toggle ${s?"open":""}`,children:r.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:r.jsx("path",{d:"M3 5L6 8L9 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),r.jsx("div",{className:"ai-draw-content-wrapper",children:r.jsxs("div",{className:"ai-draw-content",children:[r.jsx("div",{className:"ai-draw-input-wrapper",children:r.jsx("textarea",{ref:j,className:"ai-draw-textarea",value:t,onChange:er,onKeyDown:Qe,placeholder:y?"补充描述你的绘图需求（可选）...":"描述你想绘制的内容...&#10;例如：画一个宽200mm高150mm的红色矩形，中心有一个直径50mm的圆",rows:3})}),W&&r.jsxs("div",{className:"ai-draw-error",children:[r.jsx("span",{className:"error-icon",children:"⚠"}),r.jsx("span",{className:"error-text",children:W})]}),r.jsxs("div",{className:"ai-draw-actions",children:[r.jsxs("div",{className:"ai-draw-model-selector",children:[r.jsxs("button",{className:"ai-draw-model-btn",onClick:o=>{o.stopPropagation(),x(!d)},title:"切换AI模型",children:[r.jsx("span",{className:"model-icon",children:(w==null?void 0:w.icon)||"🤖"}),r.jsx("span",{className:"model-label",children:w&&p?`${w.name} / ${p.name}`:"选择模型"}),r.jsx("span",{className:`model-arrow ${d?"open":""}`,children:"▾"})]}),d&&r.jsxs("div",{className:"model-picker-dropdown",ref:L,children:[r.jsxs("div",{className:"model-picker-header",children:[r.jsx("span",{className:"model-picker-title",children:"选择AI模型"}),r.jsx("button",{className:"model-picker-close",onClick:()=>x(!1),children:"×"})]}),r.jsx("div",{className:"model-picker-list",children:Xe.map(o=>r.jsxs("div",{className:"model-provider-group",children:[r.jsxs("div",{className:"model-provider-header",children:[r.jsx("span",{className:"model-provider-icon",children:o.icon}),r.jsx("span",{className:"model-provider-name",children:o.name})]}),r.jsx("div",{className:"model-provider-models",children:o.models.map(i=>{const v=h===o.id&&P===i.id;return r.jsxs("button",{className:`model-item ${v?"selected":""}`,onClick:()=>{Ve(o.id),Je(i.id),x(!1)},children:[r.jsx("span",{className:"model-item-name",children:i.name}),r.jsx("span",{className:"model-item-desc",children:i.description}),v&&r.jsx("span",{className:"model-check",children:"✓"})]},i.id)})})]},o.id))})]})]}),r.jsx("button",{className:"ai-draw-settings-btn",onClick:o=>{o.stopPropagation(),b(!u)},title:"模型参数设置",children:r.jsx(He,{size:14})}),r.jsx("button",{className:"ai-draw-image-btn",onClick:o=>{o.stopPropagation(),A(!z)},title:"上传图片参考",children:r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:[r.jsx("rect",{x:"1",y:"1",width:"12",height:"12",rx:"2",stroke:"currentColor",strokeWidth:"1.2"}),r.jsx("circle",{cx:"4.5",cy:"4.5",r:"1.5",stroke:"currentColor",strokeWidth:"1"}),r.jsx("path",{d:"M1 9.5L4 6.5L6.5 9L9 6L13 10",stroke:"currentColor",strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round"})]})}),z&&r.jsx("div",{className:"image-upload-dropdown",ref:E,children:r.jsx(pr,{onImageAnalyzed:rr,onClear:ir,disabled:I})}),u&&p&&p.settings&&Object.keys(p.settings).length>0&&r.jsxs("div",{className:"model-settings-inline",ref:T,children:[r.jsxs("div",{className:"model-settings-inline-header",children:[r.jsxs("div",{className:"model-settings-inline-title-row",children:[r.jsx("span",{className:"model-settings-inline-title",children:"模型参数设置"}),r.jsx("button",{className:"model-settings-inline-close",onClick:()=>b(!1),children:"×"})]}),r.jsxs("div",{className:"model-settings-inline-model-info",children:[r.jsx("span",{className:"model-info-provider",children:w==null?void 0:w.name}),r.jsx("span",{className:"model-info-sep",children:"/"}),r.jsx("span",{className:"model-info-name",children:p.name})]})]}),r.jsx("div",{className:"model-settings-inline-body",children:Object.entries(p.settings).map(([o,i])=>r.jsx(wr,{settingKey:o,setting:i,savedSettings:$,currentModelId:p.id,onValueChange:Ze},o))}),r.jsxs("div",{className:"model-settings-inline-footer",children:[r.jsx("button",{className:"model-settings-reset-btn",onClick:Ke,children:"恢复默认"}),r.jsx("button",{className:"model-settings-save-btn",onClick:qe,children:"保存设置"})]})]}),r.jsx("button",{className:`ai-draw-submit ${t.trim()&&!I?"active":""}`,onClick:o=>{o.stopPropagation(),B()},disabled:!t.trim()||I,children:I?r.jsxs(r.Fragment,{children:[r.jsx("span",{className:"loading-spinner",children:"⟳"}),r.jsx("span",{children:"生成中..."})]}):r.jsxs(r.Fragment,{children:[r.jsx("span",{children:"✦"}),r.jsx("span",{children:"生成图形"})]})}),r.jsx("span",{className:"ai-draw-hint",children:"Enter 发送"})]})]})}),M&&r.jsx(hr,{onClose:()=>D(!1)}),r.jsx("style",{children:`
        .ai-draw-panel {
          position: fixed;
          bottom: 56px;
          left: 210px;
          right: 330px;
          z-index: 80;
          transition: all ${e.transitions.normal};
        }

        @media (max-width: 1200px) {
          .ai-draw-panel {
            left: 180px;
            right: 280px;
          }
        }

        @media (max-width: 900px) {
          .ai-draw-panel {
            left: 10px;
            right: 10px;
          }
        }

        .ai-draw-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          box-shadow: ${e.shadows.lg};
          cursor: pointer;
          transition: all ${e.transitions.fast};
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .ai-draw-header:hover {
          border-color: ${e.colors.bgActive};
          background: ${e.colors.bgHover};
        }

        .ai-draw-header:active {
          transform: scale(0.99);
        }

        .ai-draw-panel.expanded .ai-draw-header {
          border-radius: ${e.borderRadius.lg} ${e.borderRadius.lg} 0 0;
          border-bottom-color: transparent;
          box-shadow: none;
        }

        .ai-draw-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
        }

        .ai-draw-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }

        .ai-draw-title {
          font-family: ${e.fonts.display};
          font-size: 14px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .ai-draw-model {
          font-family: ${e.fonts.mono};
          font-size: 11px;
          color: ${e.colors.textMuted};
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ai-draw-toggle {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${e.colors.textMuted};
          transition: transform ${e.transitions.normal};
          flex-shrink: 0;
        }

        .ai-draw-help-btn {
          width: 22px;
          height: 22px;
          border: 1px solid ${e.colors.border};
          background: ${e.colors.bgTertiary};
          color: ${e.colors.textMuted};
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          border-radius: ${e.borderRadius.sm};
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all ${e.transitions.fast};
          flex-shrink: 0;
        }

        .ai-draw-help-btn:hover {
          background: ${e.colors.accent};
          color: ${e.colors.bgPrimary};
          border-color: ${e.colors.accent};
        }

        .ai-draw-toggle.open {
          transform: rotate(180deg);
        }

        .ai-draw-content-wrapper {
          max-height: 0;
          overflow: hidden;
          transition: max-height ${e.transitions.slow} ease;
        }

        .ai-draw-panel.expanded .ai-draw-content-wrapper {
          max-height: 600px;
        }

        .ai-draw-content {
          padding: 20px;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-top: none;
          border-radius: 0 0 ${e.borderRadius.lg} ${e.borderRadius.lg};
          box-shadow: ${e.shadows.lg};
        }

        .ai-draw-input-wrapper {
          margin-bottom: 12px;
        }

        .ai-draw-textarea {
          width: 100%;
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          color: ${e.colors.textPrimary};
          font-family: ${e.fonts.body};
          font-size: 14px;
          padding: 14px;
          outline: none;
          resize: vertical;
          min-height: 100px;
          max-height: 240px;
          line-height: 1.6;
          transition: border-color ${e.transitions.fast};
          box-sizing: border-box;
        }

        .ai-draw-textarea:focus {
          border-color: ${e.colors.accent};
        }

        .ai-draw-textarea::placeholder {
          color: ${e.colors.textDisabled};
        }

        .ai-draw-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: ${e.borderRadius.md};
          margin-bottom: 12px;
        }

        .error-icon {
          font-size: 16px;
          color: ${e.colors.error};
        }

        .error-text {
          font-size: 13px;
          color: ${e.colors.error};
        }

        .ai-draw-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
          flex-wrap: wrap;
        }

        .ai-draw-model-selector {
          position: relative;
          flex-shrink: 0;
        }

        .ai-draw-model-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          color: ${e.colors.textSecondary};
          font-family: ${e.fonts.display};
          font-size: 13px;
          cursor: pointer;
          transition: all ${e.transitions.fast};
          white-space: nowrap;
          flex-shrink: 0;
        }

        .ai-draw-model-btn:hover {
          background: ${e.colors.bgHover};
          border-color: ${e.colors.accent};
          color: ${e.colors.textPrimary};
        }

        .ai-draw-model-btn:active {
          transform: scale(0.97);
        }

        .model-icon {
          font-size: 16px;
        }

        .model-label {
          max-width: 160px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .model-arrow {
          font-size: 11px;
          transition: transform ${e.transitions.fast};
        }

        .model-arrow.open {
          transform: rotate(180deg);
        }

        .model-picker-dropdown {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 0;
          width: 400px;
          max-height: 520px;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          box-shadow: ${e.shadows.lg};
          overflow: hidden;
          z-index: 90;
          animation: slideUp 0.2s ease;
        }

        @media (max-width: 600px) {
          .model-picker-dropdown {
            width: 320px;
            max-height: 440px;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .model-picker-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid ${e.colors.border};
        }

        .model-picker-title {
          font-size: 15px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .model-picker-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${e.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${e.borderRadius.sm};
        }

        .model-picker-close:hover {
          background: ${e.colors.bgHover};
          color: ${e.colors.textPrimary};
        }

        .model-picker-list {
          overflow-y: auto;
          max-height: 460px;
          padding: 8px;
        }

        .model-provider-group {
          margin-bottom: 8px;
        }

        .model-provider-header {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
        }

        .model-provider-icon {
          font-size: 16px;
        }

        .model-provider-name {
          font-size: 12px;
          font-weight: 600;
          color: ${e.colors.textMuted};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .model-provider-models {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .model-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: transparent;
          border: 1px solid transparent;
          border-radius: ${e.borderRadius.md};
          cursor: pointer;
          transition: all ${e.transitions.fast};
          text-align: left;
          width: 100%;
        }

        .model-item:hover {
          background: ${e.colors.bgHover};
          border-color: ${e.colors.border};
        }

        .model-item.selected {
          background: ${e.colors.accentSubtle};
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.15);
        }

        .model-item-name {
          font-size: 14px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .model-item-desc {
          font-size: 12px;
          color: ${e.colors.textMuted};
          margin-left: auto;
          max-width: 140px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .model-check {
          color: ${e.colors.accent};
          font-weight: bold;
          font-size: 14px;
          margin-left: auto;
        }

        .ai-draw-submit {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: ${e.colors.textDisabled};
          border: none;
          border-radius: ${e.borderRadius.md};
          color: ${e.colors.bgPrimary};
          font-size: 14px;
          font-weight: 600;
          font-family: ${e.fonts.display};
          cursor: not-allowed;
          transition: all ${e.transitions.fast};
          flex-shrink: 0;
        }

        .ai-draw-submit.active {
          background: ${e.colors.accent};
          color: ${e.colors.bgPrimary};
          cursor: pointer;
        }

        .ai-draw-submit.active:hover {
          background: ${e.colors.accentHover};
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
        }

        .ai-draw-submit.active:active {
          transform: translateY(0) scale(0.98);
        }

        .ai-draw-submit:disabled {
          opacity: 0.5;
        }

        .loading-spinner {
          display: inline-block;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .ai-draw-hint {
          font-size: 12px;
          color: ${e.colors.textMuted};
          font-family: ${e.fonts.mono};
          white-space: nowrap;
        }

        @media (max-width: 600px) {
          .ai-draw-hint {
            display: none;
          }
          .ai-draw-actions {
            gap: 6px;
          }
          .ai-draw-submit {
            padding: 8px 14px;
            font-size: 13px;
          }
        }

        .ai-draw-settings-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          color: ${e.colors.textMuted};
          cursor: pointer;
          transition: all ${e.transitions.fast};
          flex-shrink: 0;
          padding: 0;
        }

        .ai-draw-settings-btn:hover {
          background: ${e.colors.bgHover};
          border-color: ${e.colors.accent};
          color: ${e.colors.accent};
        }

        .ai-draw-settings-btn:active {
          transform: scale(0.95);
        }

        .ai-draw-image-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
          color: ${e.colors.textMuted};
          cursor: pointer;
          transition: all ${e.transitions.fast};
          flex-shrink: 0;
          padding: 0;
        }

        .ai-draw-image-btn:hover {
          background: ${e.colors.bgHover};
          border-color: ${e.colors.accent};
          color: ${e.colors.accent};
        }

        .ai-draw-image-btn:active {
          transform: scale(0.95);
        }

        .image-upload-dropdown {
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          width: 420px;
          max-height: 560px;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          box-shadow: ${e.shadows.lg};
          overflow-y: auto;
          z-index: 95;
          animation: slideUp 0.2s ease;
          padding: ${e.spacing.lg};
        }

        @media (max-width: 600px) {
          .image-upload-dropdown {
            width: 320px;
            right: -60px;
            max-height: 480px;
          }
        }

        .model-settings-inline {
          position: absolute;
          bottom: calc(100% + 8px);
          right: 0;
          width: 440px;
          max-height: 560px;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          box-shadow: ${e.shadows.lg};
          overflow: hidden;
          z-index: 95;
          animation: slideUp 0.2s ease;
        }

        @media (max-width: 600px) {
          .model-settings-inline {
            width: 320px;
          }
        }

        .model-settings-inline-header {
          padding: 16px 18px;
          border-bottom: 1px solid ${e.colors.border};
        }

        .model-settings-inline-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .model-settings-inline-title {
          font-size: 15px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .model-settings-inline-close {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          color: ${e.colors.textMuted};
          font-size: 20px;
          cursor: pointer;
          border-radius: ${e.borderRadius.sm};
        }

        .model-settings-inline-close:hover {
          background: ${e.colors.bgHover};
          color: ${e.colors.textPrimary};
        }

        .model-settings-inline-model-info {
          font-size: 13px;
          color: ${e.colors.textMuted};
        }

        .model-settings-inline-body {
          padding: 16px 18px;
          overflow-y: auto;
          max-height: 380px;
        }

        .setting-item {
          margin-bottom: 16px;
        }

        .setting-item:last-child {
          margin-bottom: 0;
        }

        .setting-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .setting-label {
          font-size: 13px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
        }

        .setting-value {
          font-family: ${e.fonts.mono};
          font-size: 13px;
          color: ${e.colors.accent};
          font-weight: 600;
          min-width: 44px;
          text-align: right;
        }

        .setting-desc {
          font-size: 12px;
          color: ${e.colors.textMuted};
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .setting-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .setting-slider {
          flex: 1;
          height: 6px;
          -webkit-appearance: none;
          appearance: none;
          background: ${e.colors.bgTertiary};
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }

        .setting-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${e.colors.accent};
          cursor: pointer;
          border: 2px solid ${e.colors.bgSecondary};
          box-shadow: 0 0 0 1px ${e.colors.accent};
        }

        .setting-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: ${e.colors.accent};
          cursor: pointer;
          border: 2px solid ${e.colors.bgSecondary};
        }

        .setting-range {
          display: flex;
          justify-content: space-between;
          width: 64px;
          font-family: ${e.fonts.mono};
          font-size: 11px;
          color: ${e.colors.textDisabled};
        }

        .model-settings-inline-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 14px 18px;
          border-top: 1px solid ${e.colors.border};
        }

        .model-settings-reset-btn {
          padding: 8px 14px;
          background: transparent;
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
          color: ${e.colors.textSecondary};
          font-size: 13px;
          cursor: pointer;
          transition: all ${e.transitions.fast};
        }

        .model-settings-reset-btn:hover {
          background: ${e.colors.bgHover};
          color: ${e.colors.textPrimary};
        }

        .model-settings-save-btn {
          padding: 8px 16px;
          background: ${e.colors.accent};
          border: none;
          border-radius: ${e.borderRadius.sm};
          color: ${e.colors.bgPrimary};
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all ${e.transitions.fast};
        }

        .model-settings-save-btn:hover {
          background: ${e.colors.accentHover};
        }
      `})]})}export{vr as AIDrawPanel};
//# sourceMappingURL=AIDrawPanel-0MMnixJk.js.map
