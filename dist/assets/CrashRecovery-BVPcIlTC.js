import{r as o,d as N,u as z,s as l,a as d,j as r,t as e}from"./index-m3YnEacU.js";function T({onDismiss:a}){var j;const[i,w]=o.useState(null),[p,S]=o.useState(!1),{lastCrashSnapshot:g,hasCrashRecovery:t,crashLogs:c,markCrashRecovered:u,clearCrashLogs:h,saveBackup:m,backups:x,restoreBackup:b,deleteBackup:v,autoSaveDraftEnabled:y,setAutoSaveDraft:f}=N(),{restoreFromSnapshot:$}=z.getState(),C=o.useCallback(()=>{if(!g){l("没有可恢复的数据");return}try{const s=$(g);s.success?(i&&u(i),d("已恢复至崩溃前的工作状态"),a()):l(`恢复失败: ${s.message}`)}catch{l("恢复过程中发生错误")}},[g,i,u,a]),R=o.useCallback(()=>{h(),a()},[h,a]),M=o.useCallback(()=>{const s=z.getState().getSnapshot(),n=`备份-${new Date().toLocaleString("zh-CN")}`;m(n,s,"manual"),d("手动备份已创建")},[m]),L=o.useCallback(s=>{const n=b(s);if(n){const k=$(n);k.success?d("已从备份恢复"):l(`恢复失败: ${k.message}`)}},[b]),B=o.useCallback(s=>{v(s),d("备份已删除")},[v]);return!t&&c.length===0&&x.length===0?null:r.jsxs("div",{className:"crash-recovery-overlay",onClick:s=>s.target===s.currentTarget&&a(),children:[r.jsxs("div",{className:"crash-recovery-modal",children:[r.jsxs("div",{className:"crash-recovery-header",children:[r.jsx("div",{className:"header-icon",children:t?"⚠️":"💾"}),r.jsxs("div",{className:"header-text",children:[r.jsx("h3",{children:t?"检测到异常退出":"备份与恢复"}),r.jsx("p",{className:"header-desc",children:t?"上次使用时程序意外退出，您可以选择恢复或放弃更改":"管理您的自动保存草稿和手动备份"})]}),r.jsx("button",{className:"crash-recovery-close",onClick:a,children:"×"})]}),t&&r.jsxs("div",{className:"crash-recovery-action",children:[r.jsxs("div",{className:"recovery-card",children:[r.jsx("div",{className:"recovery-card-icon",children:"🔄"}),r.jsxs("div",{className:"recovery-card-info",children:[r.jsx("span",{className:"recovery-card-title",children:"恢复最近的工作状态"}),r.jsx("span",{className:"recovery-card-time",children:(j=c[0])!=null&&j.timestamp?new Date(c[0].timestamp).toLocaleString("zh-CN"):"未知时间"})]}),r.jsx("button",{className:"recovery-btn primary",onClick:C,children:"恢复"})]}),r.jsx("div",{className:"recovery-divider",children:r.jsx("span",{children:"或"})}),r.jsx("button",{className:"recovery-btn discard",onClick:R,children:"放弃更改，继续工作"})]}),r.jsxs("div",{className:"crash-recovery-sections",children:[r.jsxs("div",{className:"recovery-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h4",{children:"崩溃日志"}),r.jsx("button",{className:"section-action",onClick:()=>S(!p),children:p?"收起":`展开 (${c.length})`})]}),p&&r.jsx("div",{className:"crash-logs-list",children:c.length===0?r.jsx("div",{className:"empty-logs",children:"暂无崩溃记录"}):c.map(s=>r.jsxs("div",{className:`crash-log-item ${s.recovered?"recovered":""}`,onClick:()=>w(s.id===i?null:s.id),children:[r.jsxs("div",{className:"log-item-info",children:[r.jsx("span",{className:"log-item-time",children:new Date(s.timestamp).toLocaleString("zh-CN")}),r.jsx("span",{className:"log-item-error",children:s.error})]}),r.jsx("div",{className:"log-item-status",children:s.recovered?r.jsx("span",{className:"log-status recovered",children:"已恢复"}):r.jsx("span",{className:"log-status pending",children:"待恢复"})})]},s.id))})]}),r.jsxs("div",{className:"recovery-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h4",{children:"备份列表"}),r.jsx("button",{className:"section-action primary",onClick:M,children:"+ 新建备份"})]}),r.jsx("div",{className:"backups-list",children:x.length===0?r.jsx("div",{className:"empty-backups",children:"暂无备份"}):x.map(s=>r.jsxs("div",{className:"backup-item",children:[r.jsxs("div",{className:"backup-item-info",children:[r.jsx("span",{className:"backup-item-name",children:s.name}),r.jsxs("span",{className:"backup-item-meta",children:[new Date(s.createdAt).toLocaleString("zh-CN")," · ",(s.size/1024).toFixed(1)," KB",r.jsx("span",{className:`backup-type ${s.type}`,children:s.type==="manual"?"手动":"自动"})]})]}),r.jsxs("div",{className:"backup-item-actions",children:[r.jsx("button",{className:"backup-action-btn",onClick:()=>L(s.id),children:"恢复"}),r.jsx("button",{className:"backup-action-btn danger",onClick:()=>B(s.id),children:"删除"})]})]},s.id))})]}),r.jsxs("div",{className:"recovery-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h4",{children:"自动保存设置"})}),r.jsxs("div",{className:"autosave-settings",children:[r.jsxs("label",{className:"autosave-toggle",children:[r.jsx("input",{type:"checkbox",checked:y,onChange:s=>f(s.target.checked)}),r.jsx("span",{className:"autosave-toggle-label",children:"启用自动保存草稿"})]}),y&&r.jsxs("div",{className:"autosave-interval",children:[r.jsx("span",{children:"保存间隔"}),r.jsxs("select",{className:"autosave-select",value:N.getState().autoSaveDraftInterval,onChange:s=>f(!0,parseInt(s.target.value)),children:[r.jsx("option",{value:30,children:"30 秒"}),r.jsx("option",{value:60,children:"1 分钟"}),r.jsx("option",{value:180,children:"3 分钟"}),r.jsx("option",{value:300,children:"5 分钟"})]})]})]})]})]})]}),r.jsx("style",{children:`
        .crash-recovery-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .crash-recovery-modal {
          width: 560px;
          max-width: 90vw;
          max-height: 85vh;
          background: ${e.colors.bgSecondary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.lg};
          z-index: 10001;
          display: flex;
          flex-direction: column;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);
          overflow: hidden;
        }

        .crash-recovery-header {
          display: flex;
          align-items: flex-start;
          gap: ${e.spacing.md};
          padding: ${e.spacing.xl} ${e.spacing.xl} ${e.spacing.lg};
          border-bottom: 1px solid ${e.colors.border};
        }

        .header-icon {
          font-size: 28px;
          line-height: 1;
        }

        .header-text {
          flex: 1;
        }

        .header-text h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
          margin: 0 0 4px 0;
        }

        .header-desc {
          font-size: 12px;
          color: ${e.colors.textMuted};
          margin: 0;
          line-height: 1.5;
        }

        .crash-recovery-close {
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

        .crash-recovery-close:hover {
          background: ${e.colors.bgHover};
          color: ${e.colors.textPrimary};
        }

        .crash-recovery-action {
          padding: ${e.spacing.lg} ${e.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.md};
        }

        .recovery-card {
          display: flex;
          align-items: center;
          gap: ${e.spacing.md};
          padding: ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.md};
        }

        .recovery-card-icon {
          font-size: 24px;
        }

        .recovery-card-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .recovery-card-title {
          font-size: 13px;
          font-weight: 500;
          color: ${e.colors.textPrimary};
        }

        .recovery-card-time {
          font-size: 11px;
          color: ${e.colors.textMuted};
        }

        .recovery-btn {
          padding: ${e.spacing.xs} ${e.spacing.lg};
          border-radius: ${e.borderRadius.sm};
          font-size: 13px;
          cursor: pointer;
          border: 1px solid ${e.colors.border};
          font-weight: 500;
        }

        .recovery-btn.primary {
          background: ${e.colors.accent};
          color: ${e.colors.bgPrimary};
          border-color: ${e.colors.accent};
        }

        .recovery-btn.discard {
          background: transparent;
          color: ${e.colors.textMuted};
        }

        .recovery-btn.discard:hover {
          color: ${e.colors.textSecondary};
          background: ${e.colors.bgHover};
        }

        .recovery-divider {
          text-align: center;
          position: relative;
          margin: ${e.spacing.sm} 0;
        }

        .recovery-divider::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          top: 50%;
          height: 1px;
          background: ${e.colors.border};
        }

        .recovery-divider span {
          position: relative;
          background: ${e.colors.bgSecondary};
          padding: 0 ${e.spacing.sm};
          font-size: 11px;
          color: ${e.colors.textMuted};
        }

        .crash-recovery-sections {
          flex: 1;
          overflow-y: auto;
          padding: 0 ${e.spacing.xl} ${e.spacing.xl};
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.lg};
        }

        .recovery-section {
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.sm};
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .section-header h4 {
          font-size: 13px;
          font-weight: 600;
          color: ${e.colors.textPrimary};
          margin: 0;
        }

        .section-action {
          font-size: 11px;
          color: ${e.colors.textMuted};
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .section-action.primary {
          color: ${e.colors.accent};
        }

        .crash-logs-list {
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.xs};
          max-height: 160px;
          overflow-y: auto;
        }

        .empty-logs, .empty-backups {
          padding: ${e.spacing.md};
          text-align: center;
          font-size: 12px;
          color: ${e.colors.textMuted};
          background: ${e.colors.bgTertiary};
          border-radius: ${e.borderRadius.sm};
        }

        .crash-log-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${e.spacing.sm} ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
          cursor: pointer;
        }

        .crash-log-item.recovered {
          opacity: 0.6;
        }

        .log-item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .log-item-time {
          font-size: 11px;
          color: ${e.colors.textMuted};
        }

        .log-item-error {
          font-size: 12px;
          color: ${e.colors.textSecondary};
        }

        .log-status {
          font-size: 10px;
          padding: 2px 8px;
          border-radius: ${e.borderRadius.full};
          font-weight: 500;
        }

        .log-status.recovered {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .log-status.pending {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }

        .backups-list {
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.xs};
          max-height: 200px;
          overflow-y: auto;
        }

        .backup-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: ${e.spacing.sm} ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
        }

        .backup-item-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .backup-item-name {
          font-size: 12px;
          font-weight: 500;
          color: ${e.colors.textPrimary};
        }

        .backup-item-meta {
          font-size: 11px;
          color: ${e.colors.textMuted};
          display: flex;
          align-items: center;
          gap: ${e.spacing.xs};
        }

        .backup-type {
          font-size: 10px;
          padding: 1px 6px;
          border-radius: ${e.borderRadius.full};
          font-weight: 500;
        }

        .backup-type.manual {
          background: rgba(99, 102, 241, 0.1);
          color: #6366f1;
        }

        .backup-type.auto {
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
        }

        .backup-item-actions {
          display: flex;
          gap: ${e.spacing.xs};
        }

        .backup-action-btn {
          padding: 2px 10px;
          font-size: 11px;
          border: 1px solid ${e.colors.border};
          background: ${e.colors.bgSecondary};
          color: ${e.colors.textSecondary};
          border-radius: ${e.borderRadius.sm};
          cursor: pointer;
        }

        .backup-action-btn:hover {
          background: ${e.colors.bgHover};
        }

        .backup-action-btn.danger {
          color: ${e.colors.error};
          border-color: rgba(239, 68, 68, 0.2);
        }

        .autosave-settings {
          padding: ${e.spacing.md};
          background: ${e.colors.bgTertiary};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
          display: flex;
          flex-direction: column;
          gap: ${e.spacing.sm};
        }

        .autosave-toggle {
          display: flex;
          align-items: center;
          gap: ${e.spacing.sm};
          cursor: pointer;
        }

        .autosave-toggle input {
          accent-color: ${e.colors.accent};
        }

        .autosave-toggle-label {
          font-size: 12px;
          color: ${e.colors.textSecondary};
        }

        .autosave-interval {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-left: ${e.spacing.lg};
        }

        .autosave-interval span {
          font-size: 12px;
          color: ${e.colors.textMuted};
        }

        .autosave-select {
          padding: ${e.spacing.xs} ${e.spacing.sm};
          border: 1px solid ${e.colors.border};
          border-radius: ${e.borderRadius.sm};
          background: ${e.colors.bgSecondary};
          color: ${e.colors.textPrimary};
          font-size: 12px;
        }
      `})]})}export{T as CrashRecovery};
//# sourceMappingURL=CrashRecovery-BVPcIlTC.js.map
