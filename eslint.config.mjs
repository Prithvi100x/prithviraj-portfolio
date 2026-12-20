import web from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'
import {defineConfig} from 'eslint/config'
export default defineConfig([...web,...ts])
