/**
 * 地圖控制器
 * 負責初始化地圖、管理任務標記點
 */
class MapController {
  constructor() {
    this.map = null;
    this.markers = [];
    this.tasks = [];
  }

  /**
   * 初始化地圖
   * @param {string} containerId - 地圖容器的 ID
   * @param {Array} center - 中心座標 [lat, lng]
   * @param {number} zoom - 縮放等級
   */
  init(containerId = 'map', center = [22.6273, 120.3014], zoom = 13) {
    // 檢查 Leaflet 是否已載入
    if (typeof L === 'undefined') {
      console.error('Leaflet 尚未載入，請確認已引入 Leaflet 庫');
      return;
    }

    // 初始化地圖（使用 OpenStreetMap，無需 API 金鑰）
    this.map = L.map(containerId).setView(center, zoom);

    // 加入 OpenStreetMap 圖層
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(this.map);

    console.log('地圖初始化完成');
  }

  /**
   * 載入任務資料並顯示在地圖上
   * @param {Array} tasks - 任務陣列
   */
  loadTasks(tasks) {
    if (!this.map) {
      console.error('地圖尚未初始化');
      return;
    }

    this.tasks = tasks;
    this.clearMarkers();

    tasks.forEach(task => {
      this.addTaskMarker(task);
    });

    console.log(`已載入 ${tasks.length} 個任務點`);
  }

  /**
   * 新增任務標記點
   * @param {Object} task - 任務物件
   */
  addTaskMarker(task) {
    if (!this.map || !task || !task.location) {
      return;
    }

    const { lat, lng } = task.location;

    // 建立自訂圖標
    const icon = L.divIcon({
      className: 'task-marker',
      html: `
        <div class="marker-icon">
          <div class="marker-pulse"></div>
          <div class="marker-content">
            <span class="marker-price">NT$ ${task.price}</span>
          </div>
        </div>
      `,
      iconSize: [50, 50],
      iconAnchor: [25, 50],
      popupAnchor: [0, -50]
    });

    // 建立標記點
    const marker = L.marker([lat, lng], { icon }).addTo(this.map);

    // 加入點擊事件
    marker.on('click', () => {
      this.onTaskClick(task, marker);
    });

    // 加入滑鼠懸停事件
    marker.on('mouseover', () => {
      marker.setZIndexOffset(1000);
    });

    marker.on('mouseout', () => {
      marker.setZIndexOffset(0);
    });

    this.markers.push({ marker, task });
  }

  /**
   * 任務點擊事件處理
   * @param {Object} task - 任務物件
   * @param {Object} marker - Leaflet 標記物件
   */
  onTaskClick(task, marker) {
    // 取得標記點在螢幕上的位置
    const point = this.map.latLngToContainerPoint(marker.getLatLng());
    
    // 顯示任務資訊彈窗
    if (typeof taskPopup !== 'undefined') {
      taskPopup.show(task, {
        x: point.x,
        y: point.y - 100 // 稍微向上偏移，避免遮住標記點
      });
    } else {
      // 如果彈窗組件未載入，使用 Leaflet 內建 popup
      marker.bindPopup(`
        <div class="leaflet-popup-content">
          <h4>${task.title}</h4>
          <p>${task.description}</p>
          <p><strong>價格：</strong>NT$ ${task.price}</p>
          <p><strong>距離：</strong>${task.distance}</p>
          <p><strong>預估時間：</strong>${task.estimatedTime}</p>
        </div>
      `).openPopup();
    }
  }

  /**
   * 清除所有標記點
   */
  clearMarkers() {
    this.markers.forEach(({ marker }) => {
      this.map.removeLayer(marker);
    });
    this.markers = [];
  }

  /**
   * 設定地圖中心點
   * @param {Array} center - 中心座標 [lat, lng]
   * @param {number} zoom - 縮放等級（可選）
   */
  setCenter(center, zoom = null) {
    if (!this.map) return;
    
    if (zoom !== null) {
      this.map.setView(center, zoom);
    } else {
      this.map.setView(center);
    }
  }

  /**
   * 取得地圖實例（用於進階操作）
   */
  getMap() {
    return this.map;
  }
}

