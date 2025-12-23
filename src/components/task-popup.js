/**
 * 任務資訊彈窗組件
 * 用於顯示任務的詳細資訊
 */
class TaskPopup {
  constructor() {
    this.popupElement = null;
    this.init();
  }

  init() {
    // 建立彈窗容器
    this.popupElement = document.createElement('div');
    this.popupElement.id = 'task-popup';
    this.popupElement.className = 'task-popup';
    document.body.appendChild(this.popupElement);
  }

  /**
   * 顯示任務資訊
   * @param {Object} task - 任務物件
   * @param {Object} position - 彈窗位置 {x, y}
   */
  show(task, position = { x: window.innerWidth / 2, y: window.innerHeight / 2 }) {
    if (!task) return;

    const html = `
      <div class="task-popup-content">
        <button class="task-popup-close" onclick="taskPopup.hide()">&times;</button>
        <h3 class="task-popup-title">${this.escapeHtml(task.title)}</h3>
        <div class="task-popup-body">
          <p class="task-popup-description">${this.escapeHtml(task.description)}</p>
          <div class="task-popup-info">
            <div class="task-info-item">
              <span class="task-info-label">類型：</span>
              <span class="task-info-value">${this.escapeHtml(task.type)}</span>
            </div>
            <div class="task-info-item">
              <span class="task-info-label">價格：</span>
              <span class="task-info-value price">NT$ ${task.price}</span>
            </div>
            <div class="task-info-item">
              <span class="task-info-label">距離：</span>
              <span class="task-info-value">${this.escapeHtml(task.distance)}</span>
            </div>
            <div class="task-info-item">
              <span class="task-info-label">預估時間：</span>
              <span class="task-info-value">${this.escapeHtml(task.estimatedTime)}</span>
            </div>
            <div class="task-info-item">
              <span class="task-info-label">地址：</span>
              <span class="task-info-value">${this.escapeHtml(task.location.address)}</span>
            </div>
          </div>
          <div class="task-popup-note">
            <small>※ 此為展示版本，不具備實際接單功能</small>
          </div>
        </div>
      </div>
    `;

    this.popupElement.innerHTML = html;
    this.popupElement.style.display = 'flex';
    this.popupElement.style.left = `${position.x}px`;
    this.popupElement.style.top = `${position.y}px`;

    // 點擊背景關閉
    this.popupElement.addEventListener('click', (e) => {
      if (e.target === this.popupElement) {
        this.hide();
      }
    });
  }

  /**
   * 隱藏彈窗
   */
  hide() {
    if (this.popupElement) {
      this.popupElement.style.display = 'none';
    }
  }

  /**
   * 轉義 HTML 字元，防止 XSS
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// 建立全域實例
const taskPopup = new TaskPopup();

