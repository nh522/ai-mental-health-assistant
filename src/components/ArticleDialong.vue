<template>
  <el-dialog
    :title="ifEdit ? '编辑文章' : '新增文章'"
    v-model="dialogVisible"
    width="50%"
    @close="handleClose"
  >
  <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
    <el-form-item label="文章标题" prop="title">
      <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable />
    </el-form-item>
    <el-form-item label="所属分类" prop="categoryId">
      <el-select v-model="formData.categoryId" placeholder="请选择分类">
        <el-option v-for="item in props.categories" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="文章摘要" prop="summary">
      <el-input v-model="formData.summary" type="textarea" placeholder="请输入文章摘要(可选)" maxlength="1000" show-word-limit clearable  :rows="4" />
    </el-form-item>
    <el-form-item label="标签" prop="tags">
      <el-select v-model="formData.tagArray" placeholder="请输入文章标签(多个标签用逗号隔开)" multiple filterable  allow-create width="100%" >
      <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
      </el-select>
    </el-form-item>
    <el-form-item label="封面图片">
         <div class="cover-upload">
          <el-upload
            class="avatar-uploader"
            action="#"
            :before-upload="beforeUpload"
            :http-request="handleUploadRequest"
            accept="image/*"
            :show-file-list="false"
          >
            <div v-if="!imgUrl" class="cover-placeholder">
              <p>点击上传封面图片</p>
            </div>
            <img v-else :src="imgUrl" alt="封面图片" class="cover-image" />
          </el-upload>
          <div v-if="imgUrl" class="cover-remove" >
            <el-button type="danger" size="mini" @click="handleRemove">移除封面</el-button>
          </div>
         </div> 
    </el-form-item>
    <el-form-item label="文章内容" prop="content">
      <RichTextEditor 
      v-model="formData.content" 
      :maxCharCount="5000"
      @change="handleContentChange"
      @create="handleEditorCreated"
      min-height="400px"
      placeholder="请输入文章内容" />
    </el-form-item>
  </el-form>
  <div v-if="btnPreview">
    <h3>内容预览</h3>
    <div v-html="formData.content"></div>
  </div>
  <template #footer>
    <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '隐藏预览' : '预览效果' }}</el-button>
    <el-button @click="handleClose">取消</el-button>
    <el-button type="primary" @click="handleSubmit()" :loading="loading">{{ ifEdit ? '更新文章' : '创建文章' }} </el-button>
  </template>
  </el-dialog>
</template>

<script setup>
import { ref ,computed,reactive,nextTick,watch} from 'vue'  
import { ElMessage } from 'element-plus'
import { fileBaseUrl } from '@/config/index.js'
import { uploadFile } from '@/api/admin.js'
import RichTextEditor from '@/components/RichTextEditor.vue'
import { createArticle, updateArticle } from '@/api/admin.js' 

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  categories: {
    type: Array,
    default: () => []
  },
  article: {
    type: Object,
    default: null
  },
})

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
  
  get(){
    return props.modelValue
  },
  set(val){ 
    emit('update:modelValue', val)
  } 
})

const ifEdit = computed(() => 
   !!props.article ?.id
)
//监听编辑
watch(() => props.article, (newVal) => {
  if(newVal){
    nextTick(() => {
      Object.assign(formData, newVal)
      businessId.value = newVal.id
    imgUrl.value = fileBaseUrl + newVal.coverImage
    })
  }
}) 

const handleClose = () => {
  formRef.value.resetFields()
  formData.tagArray = []
  businessId.value = null
  handleRemove()
  emit('update:modelValue', false)
}

//表单数据
const formData = reactive({
  
    "title": "",
    "content": "",
    "coverImage": "",
    "categoryId": 1,
    "summary": "",
    "tags": "",
    "id": ""
})

//表单校验规则
const rules = reactive({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { max: 200, message: '文章标题最多200个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  // summary: [
  //   { max: 1000, message: '文章摘要最多1000个字符', trigger: 'blur' }
  // ],
  // tags: [
  //   { required: true, message: '请选择标签', trigger: 'change' }
  // ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { max: 5000, message: '文章内容最多5000个字符', trigger: 'blur' }
  ],
})

const commonTags = [

  '情绪管理', '焦虑', '抑郁', '压力', '睡眠', 

  '冥想', '正念', '放松', '心理健康', '自我成长',

  '人际关系', '工作压力', '学习方法', '生活技巧'

]
//上传图片
const imgUrl = ref('')
const beforeUpload = (file) => {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5
  if(!isImage){
    ElMessage.error('请上传图片文件')
    return false
  }
  if(!isLt5M){
    ElMessage.error('图片大小不能超过5MB')
       return false
  }
  return true
}
const businessId = ref(null)
const handleUploadRequest = async ({file}) => {
  //uuid生成
  businessId.value = crypto.randomUUID()
  //上传文件
  const fileRes = await uploadFile(file, {businessId: businessId.value})
  //拼接文件路径
  imgUrl.value = fileBaseUrl + fileRes.filePath
  //将文件路径赋值给表单数据
  formData.coverImage = fileRes.filePath
}

//移除封面
const handleRemove = () => {
  imgUrl.value = ''
  formData.coverImage = ''
}

//富文本
const handleContentChange = (data) => {
  formData.content = data.html
}
const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
  editorInstance.value = editor
  //编辑
  if(formData.content && editor){
    nextTick(() => {
      editor.setHtml(formData.content)
    })
  }
}


const btnPreview = ref(false)
//提交
const formRef = ref(null)
const loading = ref(false)
//提交表单
const handleSubmit =  () => {
   formRef.value.validate((valid, fields) => {
    if(valid){
      loading.value = true
    }
    const submitData = {
      ...formData,
      tags: formData.tagArray.join(','),   
    }
    delete submitData.tagArray



    if(ifEdit.value){
      //新增
      submitData.id = businessId.value
      createArticle(businessId.value, submitData).then(res => {
        loading.value = false
        emit('success')
      })
    }else{
      //编辑
      updateArticle(props.article.id, submitData).then(res => {
        loading.value = false
        emit('success')

      })
    }
  })  
}

</script>
<style lang="scss" scoped>
.cover-placeholder{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 120px;
  color: #8b949e;
  background-color: #f6f8fa;
}
.cover-image{
  width: 200px;
  height: 120px;
  display: block;
}
</style>
