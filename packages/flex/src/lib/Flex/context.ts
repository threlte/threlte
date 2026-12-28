import type { CurrentWritable } from '@threlte/core'
import { getContext, onDestroy, setContext } from 'svelte'
import type { Group } from 'three'
import type { Node } from 'yoga-layout'
import type Yoga from 'yoga-layout'
import type { Axis, ClassParser, NodeProps } from '../lib/props.js'

type FlexContextEvent = 'reflow:before' | 'reflow:after'

type FlexContextNode = {
  node: Node
  group: Group
  props: NodeProps
}

export type FlexContextData = {
  yoga: typeof Yoga
  nodes: Map<Node, FlexContextNode>
  addNode: (node: Node, group: Group, props: NodeProps) => void
  updateNodeProps: (node: Node, props: NodeProps, force?: boolean) => void
  removeNode: (node: Node) => void
  scaleFactor: CurrentWritable<number>
  mainAxis: CurrentWritable<Axis>
  crossAxis: CurrentWritable<Axis>
  depthAxis: CurrentWritable<Axis>
  rootGroup: Group
  rootWidth: CurrentWritable<number>
  rootHeight: CurrentWritable<number>
  reflow: () => void
  classParser?: ClassParser
}

export type FlexContext = FlexContextData & {
  emit: (type: FlexContextEvent) => void
  onEvent: (type: FlexContextEvent, callback: () => void) => void
}

export const flexContextName = '__threlte-flex'

export const createFlexContext = (data: FlexContextData) => {
  const listeners: Record<FlexContextEvent, Set<() => void>> = {
    'reflow:before': new Set(),
    'reflow:after': new Set()
  }
  const context = Object.assign(data, {
    emit: (type: FlexContextEvent) => {
      // copied so that listeners added while emitting wait for the next reflow
      for (const callback of [...listeners[type]]) callback()
    },
    onEvent: (type: FlexContextEvent, callback: () => void) => {
      listeners[type].add(callback)
      onDestroy(() => listeners[type].delete(callback))
    }
  })
  setContext<FlexContext>(flexContextName, context)
  return context
}

export const useFlex = () => {
  return getContext<FlexContext>(flexContextName)
}
