import service from '@/utils/request'

export function login(data) {
  return service({
    url: '/user/login',
    method: 'post',
    data
  })
}

export function categoryTree() {
  return service({
    url: '/knowledge/category/tree',
    method: 'get',
  })
}

export function articlePage(params) {
  return service({
    url: '/knowledge/article/page',
    method: 'get',
    params
  })
}

export function uploadFile(file, businessInfo) {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', 'ARTICLE')
  formData.append('businessId', businessInfo.businessId)
  formData.append('businessField', 'cover')
  return service.post('/file/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function createArticle(data) {
  return service.post('/knowledge/article', data)
}

export function getArticleDetail(id) {
  return service.get(`/knowledge/article/${id}`)
}

export function updateArticle(id, data) {
  return service.put(`/knowledge/article/${id}`, data)
}

export function changeArticleStatus(id, data) {
  return service.put(`/knowledge/article/${id}/status`, data)
}

export function deleteArticle(id) {
  return service.delete(`/knowledge/article/${id}`)
}

export function getConsultationPage(params) {
  return service({
    url: '/psychological-chat/sessions',
    method: 'get',
    params
  })
}

export function getSessionDetail(sessionId) {
  return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}


export function getEmotionalPage(params) {
  return service({
    url: '/emotion-diary/admin/page',
    method: 'get',
    params
  })
}

export function getAnalyticsOverview() {
  return service.get(`/data-analytics/overview`)
}

export function logout() {
  return service.post(`/user/logout`)
}


export const startSession = (data) => {
  return service.post(`/psychological-chat/session/start`, data)
}


export const getSessionList = (params) => {
  return service.post(`/psychological-chat/sessions`, params)
}

