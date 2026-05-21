import{r as e,b as h,j as r,t as o}from"./index-m3YnEacU.js";const a=[{id:"welcome",title:"欢迎使用 CAD Web",description:"这是一款 AI 驱动的智能 CAD 设计工具。你可以在这里绘制图形、添加标注、使用 AI 辅助设计，以及导入导出专业格式文件。",action:"开始体验"},{id:"toolbar",title:"工具栏",description:"左侧工具栏提供了完整的 CAD 绘图工具，包括直线、矩形、圆、多边形等绘图工具，以及移动、复制、旋转、镜像等修改工具。点击工具或按快捷键即可切换。",highlight:".toolbar",position:{left:"0",top:"0",bottom:"32px"},action:"下一步"},{id:"canvas",title:"绘图区域",description:"中间是主要的绘图区域。你可以使用鼠标滚轮缩放，按住中键平移视图。选中图形后可以使用 Delete 键删除，或使用 Ctrl+D 复制。",highlight:".workspace",position:{left:"200px",top:"40px",bottom:"32px"},action:"下一步"},{id:"topbar",title:"文件操作",description:"顶部工具栏支持新建、保存、导入和导出功能。支持 JSON、CAD、SVG、PNG、DXF 等多种格式。自动保存功能会在后台保护你的工作成果。",highlight:".topbar",position:{top:"0",left:"0",right:"0"},action:"下一步"},{id:"ai",title:"AI 辅助设计",description:"右侧 AI 面板支持通过文字描述生成图形。输入你的设计想法，AI 会自动生成对应的 CAD 图形。你也可以上传参考图片让 AI 理解你的设计意图。",highlight:".ai-panel",position:{right:"0",top:"40px",bottom:"32px"},action:"下一步"},{id:"recovery",title:"数据恢复",description:'通过顶部工具栏的"找回设置"按钮，你可以查看历史版本和操作记录，随时恢复到之前的工作状态。每次恢复操作都可以撤销。你也可以使用"模板"按钮快速开始新项目。',highlight:".topbar",position:{top:"0",left:"0",right:"0"},action:"开始使用"}],p="cad-onboarding-completed";function y({onComplete:t}){const[n,m]=e.useState(0),[s,d]=e.useState(!1);e.useEffect(()=>{if(!localStorage.getItem(p)){const x=setTimeout(()=>d(!0),500);return()=>clearTimeout(x)}},[]);const c=e.useCallback(()=>{n<a.length-1?m(i=>i+1):(localStorage.setItem(p,"true"),d(!1),h("onboarding_complete"),t==null||t())},[n,t]),l=e.useCallback(()=>{localStorage.setItem(p,"true"),d(!1),h("onboarding_complete",{skipped:!0}),t==null||t()},[t]),g=e.useCallback(i=>{i.key==="Escape"?l():(i.key==="Enter"||i.key===" ")&&c()},[c,l]);if(e.useEffect(()=>{if(s)return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[s,g]),!s)return null;const b=a[n],f=(n+1)/a.length*100;return r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"onboarding-overlay"}),r.jsxs("div",{className:"onboarding-modal",children:[r.jsxs("div",{className:"onboarding-header",children:[r.jsx("div",{className:"onboarding-progress-bar",children:r.jsx("div",{className:"onboarding-progress-fill",style:{width:`${f}%`}})}),r.jsxs("span",{className:"onboarding-step-count",children:[n+1," / ",a.length]})]}),r.jsxs("div",{className:"onboarding-content",children:[r.jsx("h2",{className:"onboarding-title",children:b.title}),r.jsx("p",{className:"onboarding-description",children:b.description})]}),r.jsxs("div",{className:"onboarding-footer",children:[r.jsx("button",{className:"onboarding-btn secondary",onClick:l,children:"跳过引导"}),r.jsx("button",{className:"onboarding-btn primary",onClick:c,children:b.action})]})]}),r.jsx("style",{children:`
        .onboarding-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 9998;
          animation: fadeIn 0.3s ease;
        }

        .onboarding-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 480px;
          max-width: 90vw;
          background: ${o.colors.bgSecondary};
          border: 1px solid ${o.colors.border};
          border-radius: ${o.borderRadius.lg};
          padding: ${o.spacing.xl};
          z-index: 9999;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease;
        }

        .onboarding-header {
          display: flex;
          align-items: center;
          gap: ${o.spacing.md};
          margin-bottom: ${o.spacing.lg};
        }

        .onboarding-progress-bar {
          flex: 1;
          height: 4px;
          background: ${o.colors.bgTertiary};
          border-radius: ${o.borderRadius.full};
          overflow: hidden;
        }

        .onboarding-progress-fill {
          height: 100%;
          background: ${o.colors.accent};
          border-radius: ${o.borderRadius.full};
          transition: width 0.3s ease;
        }

        .onboarding-step-count {
          font-family: ${o.fonts.mono};
          font-size: 11px;
          color: ${o.colors.textMuted};
          white-space: nowrap;
        }

        .onboarding-content {
          margin-bottom: ${o.spacing.xl};
        }

        .onboarding-title {
          font-size: 20px;
          font-weight: 600;
          color: ${o.colors.textPrimary};
          margin-bottom: ${o.spacing.md};
        }

        .onboarding-description {
          font-size: 14px;
          line-height: 1.6;
          color: ${o.colors.textSecondary};
        }

        .onboarding-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .onboarding-btn {
          padding: ${o.spacing.sm} ${o.spacing.lg};
          border-radius: ${o.borderRadius.md};
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all ${o.transitions.fast};
          border: 1px solid transparent;
        }

        .onboarding-btn.secondary {
          background: transparent;
          color: ${o.colors.textMuted};
          border-color: ${o.colors.border};
        }

        .onboarding-btn.secondary:hover {
          color: ${o.colors.textPrimary};
          background: ${o.colors.bgHover};
        }

        .onboarding-btn.primary {
          background: ${o.colors.accent};
          color: ${o.colors.bgPrimary};
          border-color: ${o.colors.accent};
        }

        .onboarding-btn.primary:hover {
          background: ${o.colors.accentHover};
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
      `})]})}export{y as Onboarding};
//# sourceMappingURL=Onboarding-CXo3OqeJ.js.map
