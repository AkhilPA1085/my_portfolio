import type { Project } from "@/lib/portfolio";

export function ProjectVisual({ visual, hero = false }: { visual: Project["visual"]; hero?: boolean }) {
  if (hero) {
    return <div className="hero-art" aria-label="Illustration of a payment processing workflow" role="img">
      <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
      <div className="art-top"><span className="art-dot"></span> PAYMENT WORKFLOW <span className="art-line"></span> </div>
      <div className="art-window">
        <div className="art-window-head"><span className="window-dots"><i></i><i></i><i></i></span><span>bulk-payment-link / workflow</span></div>
        <div className="art-window-body">
          <div className="art-label">SOURCE</div>
          <div className="flow-node primary"><span className="flow-icon">↑</span><span><strong>CSV upload</strong><small>Up to 500 records</small></span><span className="node-chip">CSV</span></div>
          <div className="flow-connector"><span></span></div>
          <div className="flow-node"><span className="flow-icon">✓</span><span><strong>Validate records</strong><small>Row-level feedback</small></span></div>
          <div className="flow-connector"><span></span></div>
          <div className="flow-node"><span className="flow-icon">↻</span><span><strong>Background processing</strong><small>Job polling & recovery</small></span></div>
          <div className="flow-connector"><span></span></div>
          <div className="flow-result"><span>✓</span> Results & status recovery <span>→</span></div>
        </div>
      </div>
      <div className="art-bottom"><span>Illustrative workflow</span><span>Frontend → APIs → Systems</span></div>
    </div>;
  }

  return <div className={`project-visual visual-${visual}`} role="img" aria-label={`Conceptual illustration of ${visual === "payments" ? "payment operation actions" : visual === "bulk" ? "asynchronous job processing" : visual === "access" ? "role-based permissions" : "an ecommerce customer journey"}`}>
    {visual === "payments" && <div className="mini-window">
      <div className="mini-head"><span>Transaction operations</span><span className="mini-live"><i></i> Workflow</span></div>
      <div className="mini-payment"><span className="mini-symbol">→</span><span><strong>Merchant payment</strong><small>Available actions</small></span></div>
      <div className="transaction-actions"><span>Capture</span><span>Multi-capture</span><span>Void</span><span>Refund</span><span>Reversal</span></div>
      <div className="mini-note">Configuration-driven actions <span>→</span></div>
    </div>}
    {visual === "bulk" && <div className="mini-window queue-window">
      <div className="mini-head"><span>Async processing architecture</span><span className="mini-live"><i></i> Queue</span></div>
      <div className="queue-row"><div>CSV<span>Upload</span></div><b>→</b><div>API<span>Express</span></div><b>→</b><div>Queue<span>BullMQ</span></div></div>
      <div className="queue-connector">↓</div>
      <div className="queue-row queue-bottom"><div>Worker<span>Retries</span></div><b>→</b><div>DB<span>PostgreSQL</span></div></div>
      <div className="mini-note">Idempotency · Failure isolation <span>✓</span></div>
    </div>}
    {visual === "access" && <div className="mini-window permission-window">
      <div className="mini-head"><span>Roles & permissions</span><span className="mini-live"><i></i> RBAC</span></div>
      <div className="permission-grid"><span></span><span>View</span><span>Edit</span><span>Manage</span>
        <strong>Payments</strong><em>✓</em><em>✓</em><em>–</em>
        <strong>Users</strong><em>✓</em><em>–</em><em>–</em>
        <strong>Reports</strong><em>✓</em><em>–</em><em>–</em>
      </div><div className="mini-note">Page-level & action-level access <span>✓</span></div>
    </div>}
    {visual === "commerce" && <div className="mini-window commerce-window">
      <div className="mini-head"><span>Customer journey</span><span className="mini-live"><i></i> Commerce</span></div>
      <div className="commerce-body"><div className="commerce-step"><span>1</span><strong>Personalize</strong><small>Product choices</small></div><div className="commerce-step"><span>2</span><strong>Checkout</strong><small>Order creation</small></div><div className="commerce-step"><span>3</span><strong>Track</strong><small>Order status</small></div></div>
      <div className="mini-note">Responsive, state-driven experiences <span>→</span></div>
    </div>}
  </div>;
}
