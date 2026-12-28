import type { ComputedRef, InjectionKey } from 'vue'

export type PreviewDataSources = Record<string, Record<string, unknown>>

export const previewDataSourcesKey: InjectionKey<ComputedRef<PreviewDataSources>> = Symbol('preview-data-sources')
