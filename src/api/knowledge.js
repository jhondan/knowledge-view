import axios from 'axios'
const baseUrl = 'http://localhost:8081/api'

// 获取学科树形
export function getTreeData() {
  return axios.get(`${baseUrl}/tree/knowledge`)
}

// 分页查询
export function getKnowledgePage(pageNum, pageSize, subjectId = 0) {
  // 改用反引号 `，不是单引号 '
  return axios.get(`${baseUrl}/knowledge/page`, {
    params: {
      pageNum,
      pageSize,
      subjectId
    }
  })
}