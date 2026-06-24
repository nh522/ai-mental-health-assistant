<template>
  <div>
  <PageHead title="知识文章">
    <template #buttons>
      <el-button @click="handleEdit({})"  type="primary">新增</el-button>
      <el-button type="primary">删除</el-button>
    </template>
  </PageHead>
  <TableSearch :formItem="formItem" @search="handleSearch" />
  <el-table :data="tableData" style="width: 100%; margin-top: 25px;">
    <el-table-column  label="文章标题"  width="450" fixed="left">
      <template #default="scope">
        <div style="display: flex; align-items: center;">
          <el-icon><Timer /></el-icon>
          <span>{{scope.row.title}}</span>
        </div>
      </template>
    </el-table-column>
    <el-table-column  label="分类" width="200">
      <template #default="scope">
        <div style="display: flex; align-items: center;">
          <el-icon><Timer /></el-icon>
          <span>{{categoryMap[scope.row.categoryId]}}</span>
        </div>
      </template>
    </el-table-column>
    <el-table-column  prop="authorName" label="作者" width="150" />
    <el-table-column  prop="readCount" label="阅读量" width="150" />
    <el-table-column  prop="updatedAt" label="发布时间" width="150" />
     <el-table-column  label="操作" width="240" fixed="right">
      <template #default="scope">
        <el-button @click="handleEdit(scope.row)" text type="primary">编辑</el-button>
        <el-button @click="handlePublish(scope.row)" v-if="scope.row.status === 0 || scope.row.status === 2" text type="success">发布</el-button>
        <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status === 1" text type="warning">下线</el-button>
        <el-button @click="handleDelete(scope.row)"text  >删除</el-button>
      </template>
    </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 25px;"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pagination.total"
      :page-size.sync="pagination.size"
      @current-change="handleChange"
      @size-change="handleChange"
    />
    <ArticleDialong v-model:modelValue="dialogVisible" :article="currentArticle" :categories="categories" @success="handleSuccess" />
  </div>
</template>
<script setup>
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { categoryTree, articlePage } from '@/api/admin'
import { onMounted, reactive, ref } from 'vue'
import { Timer } from '@element-plus/icons-vue'
import ArticleDialong from '@/components/ArticleDialong.vue'
import { getArticleDetail ,changeArticleStatus,deleteArticle } from '@/api/admin'
import { ElMessageBox, ElMessage } from 'element-plus'

const formItem = ref([
  {
    comp: 'input',
    prop: 'title',
    label: '文章标题',
    placeholder: '请输入标题',
  },
  {
    comp: 'select',
    prop: 'categoryId',
    label: '分类',
    placeholder: '请选择分类',
    options: [],
  },
  {
    comp: 'select',
    prop: 'status',
    label: '状态',
    placeholder: '请选择状态',
    options: [
      {
        label: '草稿',
        value: '0'
      },
      {
        label: '已发布',
        value: '1'
      },
      {
        label: '已下线',
        value: '2'
      }
    ]
  }
])

// 分页参数
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total: 0,
})
//分类映射
const categoryMap = reactive({})
//分类列表
const categories = ref([])
//文章列表
const tableData = ref([])
//文章详情弹窗
const dialogVisible = ref(false)
const handleSuccess = () => {
  dialogVisible.value = false
  handleSearch()
}
const handleSearch = async (formData) => {
  console.log(formData,'查询参数')
  const params = {
    ...pagination, 
    ...formData,
  }

  const res = await articlePage(params)
  tableData.value = res.data.records
  pagination.total = res.data.total
}

const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}

const currentArticle = ref(null)
//编辑
const handleEdit = (row) => {
  if(!row.id) {
    currentArticle.value = null
    dialogVisible.value = true
  }else{
    getArticleDetail(row.id).then(res => {
    currentArticle.value = res.data
    dialogVisible.value = true
      })
  
  }
}
//发布
const handlePublish = (row) => {
  
  ElMessageBox.confirm('确认发布吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    changeArticleStatus(row.id, {status: 1}).then(res => {
      ElMessage.success('发布成功')
      handleSearch()
    })
  })
}

//下线
const handleUnpublish = (row) => {
  ElMessageBox.confirm('确认下线吗？', '提示', {
    confirmButtonText: '确定下线',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    deleteArticle(row.id).then(res => {
      ElMessage.success('下线成功')
      handleSearch()
    })
  })
  }
const handleDelete = (row) => {
  ElMessageBox.confirm('确认删除吗？', '提示', {
    confirmButtonText: '确定删除',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    deleteArticle(row.id).then(res => {
      ElMessage.success('删除成功')
      handleSearch()
    })
  })
}


onMounted(async () => {
  const res = await categoryTree()

   categories.value = res.data.map(item => {
    categoryMap[item.id] = item.categoryName
    return{
    label: item.categoryName,
    value: item.id
    }
  })
  console.log(categories.value)
 formItem.value[1].options = categories.value

  //获取文章列表
  handleSearch()

})







</script>
<style lang="scss" scoped>


</style>