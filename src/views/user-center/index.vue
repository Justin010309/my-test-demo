<template>
  <MainLayout>
    <!-- 瀑布流ECharts容器：固定高度+滚动条，大屏适配100%宽度 -->
    <div id="waterfall-chart" style="width: 100%; height: 800px; overflow-y: auto; border: 1px solid #eee;"></div>
  </MainLayout>
</template>

<script lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import _ from 'lodash'; // 节流用，大屏必装
import MainLayout from '@/layouts/MainLayout.vue'

export default {
  setup() {
    const chartInstance = ref(null); // ECharts实例
    const chartDom = ref(null); // 容器DOM
    const totalData = ref([]); // 总数据（模拟10万条大屏数据）
    const pageSize = 200; // 每次加载的分片大小
    const currentPage = ref(1); // 当前加载页数
    // 虚拟滚动核心配置（大屏适配）
    const virtualConfig = ref({
      itemHeight: 70, // 每个瀑布流项的固定高度（大屏统一样式）
      visibleCount: 15, // 可视区域能显示的项数
      bufferCount: 5, // 缓存区（避免滚动空白）
      scrollTop: 0, // 当前滚动距离
      columnNum: 3, // 瀑布流列数（大屏常用3-4列）
    });

    // 1. 模拟大屏海量数据（真实场景：接口分片获取）
    const generateBigData = (page) => {
      const start = (page - 1) * pageSize;
      const end = page * pageSize;
      return Array.from({ length: pageSize }, (_, i) => ({
        id: start + i,
        name: `大屏指标${start + i + 1}`,
        value: Math.floor(Math.random() * 1000), // 模拟业务数值
        column: (start + i) % virtualConfig.value.columnNum, // 分配列
      }));
    };

    // 2. 计算可视区域数据（虚拟滚动核心）
    const getVisibleData = () => {
      const { scrollTop, itemHeight, visibleCount, bufferCount, columnNum } = virtualConfig.value;
      // 计算起始/结束索引（包含缓存区，避免滚动空白）
      const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferCount);
      const endIndex = Math.min(
        totalData.value.length,
        startIndex + visibleCount + 2 * bufferCount
      );
      // 筛选可视区数据，并计算每个项的偏移位置
      return totalData.value.slice(startIndex, endIndex).map((item, idx) => ({
        ...item,
        offsetTop: (startIndex + idx) * itemHeight, // 真实垂直偏移
        offsetLeft: (item.column * (100 / columnNum)) + '%', // 列水平偏移（百分比适配大屏）
      }));
    };

    // 3. 渲染ECharts（自定义系列实现瀑布流）
    const renderChart = () => {
      const visibleData = getVisibleData();
      if (!chartInstance.value) return;

      const option = {
        // 大屏性能优先：关闭所有动画
        animation: false,
        animationDuration: 0,
        animationEasing: 'linear',
        // 隐藏坐标轴（瀑布流无需默认轴）
        xAxis: { show: false },
        yAxis: { show: false },
        grid: {
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          containLabel: true,
        },
        // 自定义系列：核心实现瀑布流布局
        // 核心修改：renderItem 中正确获取容器宽度
        series: [
          {
            type: 'custom',
            renderItem: (params, api) => {
              const item = api.value(0);
              // 🌟 修复点1：正确获取ECharts容器宽度
              const chartWidth = api.getZr().getWidth(); // 获取整个图表画布的宽度
              const columnNum = virtualConfig.value.columnNum;

              // 🌟 修复点2：计算列宽（适配多列瀑布流）
              const columnWidth = (chartWidth / columnNum) - 20; // 减去内边距

              // 🌟 修复点3：计算x坐标（替代错误的api.width()）
              // api.coord([x, y]) 是将数据坐标转换为画布像素坐标，这里x用列索引计算
              const x = (item.column * chartWidth) / columnNum + 10; // 列左偏移 + 内边距

              // y坐标：修正滚动偏移（原有逻辑保留）
              const y = item.offsetTop - virtualConfig.value.scrollTop;
              const height = virtualConfig.value.itemHeight - 10;

              return {
                type: 'group',
                position: [x, y],
                children: [
                  {
                    type: 'rect',
                    shape: { x: 0, y: 0, width: columnWidth, height: height },
                    style: {
                      fill: item.value > 500 ? '#FF4D4F' : '#1890FF',
                      borderRadius: 4,
                    },
                  },
                  {
                    type: 'text',
                    position: [10, height / 2],
                    style: {
                      text: `${item.name}\n值：${item.value}`,
                      fontSize: 12,
                      fill: '#fff',
                      textAlign: 'left',
                      textVerticalAlign: 'middle',
                    },
                  },
                ],
              };
            },
            data: visibleData,
          },
        ]
      };

      chartInstance.value.setOption(option);
    };

    // 4. 监听滚动事件（节流避免频繁渲染）
    const handleScroll = _.throttle((e) => {
      // 更新滚动距离
      virtualConfig.value.scrollTop = e.target.scrollTop;
      // 滚动到底部时加载下一页（分片加载）
      const { scrollTop, scrollHeight, clientHeight } = e.target;
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        currentPage.value += 1;
        totalData.value = [...totalData.value, ...generateBigData(currentPage.value)];
      }
      // 重新渲染可视区
      renderChart();
    }, 16); // 16ms ≈ 60fps，大屏流畅阈值

    // 5. 初始化ECharts
    const initChart = () => {
      chartDom.value = document.getElementById('waterfall-chart');
      chartInstance.value = echarts.init(chartDom.value);
      // 初始加载第一页数据
      totalData.value = generateBigData(1);
      // 绑定滚动事件
      chartDom.value.addEventListener('scroll', handleScroll);
      // 首次渲染
      renderChart();
      // 大屏窗口适配
      window.addEventListener('resize', () => chartInstance.value.resize());
    };

    // 生命周期：初始化+销毁（避免大屏内存泄漏）
    onMounted(() => initChart());
    onUnmounted(() => {
      chartDom.value?.removeEventListener('scroll', handleScroll);
      chartInstance.value?.dispose();
      window.removeEventListener('resize', () => chartInstance.value.resize());
    });

    return {};
  },
};

</script>

<style scoped>
.user-center {
  padding: 20px;
}

.user-center h2 {
  margin-bottom: 20px;
  color: #333;
}

.user-list {
  margin-top: 20px;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.empty-tip {
  margin-top: 20px;
  color: #999;
}
</style>