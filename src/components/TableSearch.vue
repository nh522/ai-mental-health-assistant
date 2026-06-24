<template>
    <el-form :ref="ruleFormRef" :model="formData">
      <el-row :gutter="24">
        <template v-for="item in formItemAtters" :key="item.prop">
          <el-col v-bind="item.col">
        <el-form-item :label="item.label" :prop="item.prop">
          <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
          <template v-if="item.comp === 'select'">
            <el-option label="全部" value=""></el-option>
            <el-option v-for="opt in item.options" :key="opt.value" :label="opt.label" :value="opt.value"></el-option>
          </template>
        </component>
        </el-form-item>
      </el-col>
      </template>
      </el-row>
      <el-row>
        <el-button type="primary" @click="handleSearch">查询</el-button>
        <el-button  @click="handleReset(ruleFormRef)">重置</el-button>
      </el-row>
    </el-form>
</template>
<script setup>
import { ref, reactive, computed } from 'vue'

const props = defineProps({
  formItem: {
    type: Array,
    default: () => [],
  },
})
const emit = defineEmits(['search'])

const formItemAtters = computed(() => {
  return props.formItem.map(item => ({
    ...item,
    col: { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 },
  }))
})
// 表单数据
const  ruleFormRef = ref()
const formData = reactive({})
// 初始化表单默认值（必须！reset 靠这个）
// const initFormData = () => {
//   props.formItem.forEach(item => {
//     formData[item.prop] = ''
//   })
// }
// initFormData()
const isComp = (comp) => {
  return {
    input: 'ElInput',
    select: 'ElSelect',
  }[comp]
}
const handleSearch = () => {
  
  emit('search', formData)
}
const handleReset = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
  emit('search', formData)
}
</script>