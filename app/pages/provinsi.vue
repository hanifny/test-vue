<template>
    <div class="container p-5">
        <h3>Data Provinsi</h3>

        <a class="btn btn-primary my-3" href="/provinsi/tambah">Tambah</a>
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th class="text-center">No</th>
                    <th class="text-center">Kode</th>
                    <th class="text-center">Nama Provinsi</th>
                    <th class="text-center">Active</th>
                    <th class="text-center">Aksi</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(provinsi, index) in list_provinsi" key="provinsi.id">
                    <td>{{ index+1 }}</td>
                    <td>{{ provinsi.kode }}</td>
                    <td>{{ provinsi.nama }}</td>
                    <td>
                        <input type="checkbox" v-model="provinsi.is_active">
                    </td>
                    <td>
                        <a class="btn btn-warning" :href="'/provinsi/'+provinsi.id+'/edit'">Edit</a>
                        <a class="btn btn-danger" :href="'/api/provinsi/'+provinsi.id+'/delete'">Hapus</a>
                    </td>
                </tr>
            </tbody>
        </table> 
    </div>
</template>

<script setup>
// const { data: list_provinsi } = await $fetch('http://127.0.0.1:8000/api/provinsi')
const list_provinsi = ref([])

const getListProvinsi = async() => {
    const response = await $fetch('http://127.0.0.1:8000/api/provinsi')
    list_provinsi.value = response.data
}

onMounted(() => {
    getListProvinsi()
})

</script>