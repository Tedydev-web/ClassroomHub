import { PRODUCT_URLS } from '@cio/utils/constants';
import { z } from 'zod';

import { MCP_VERSION } from './version';

const ZConfig = z.object({
  CLASSROOMIO_API_URL: z.string().url().default(PRODUCT_URLS.api),
  CLASSROOMIO_API_KEY: z.string().min(1),
  CLASSROOMIO_USER_AGENT: z.string().min(1).default(`classroom-mcp/${MCP_VERSION}`)
});

export type McpServerConfig = z.infer<typeof ZConfig>;

export function getConfig(env: NodeJS.ProcessEnv = process.env): McpServerConfig {
  const normalized = {
    ...env,
    CLASSROOMIO_API_URL: env.CLASSROOMIO_API_URL || env.CLASSROOM_API_URL,
    CLASSROOMIO_API_KEY: env.CLASSROOMIO_API_KEY || env.CLASSROOM_API_KEY,
    CLASSROOMIO_USER_AGENT: env.CLASSROOMIO_USER_AGENT || env.CLASSROOMHUB_USER_AGENT
  };
  return ZConfig.parse(normalized);
}
