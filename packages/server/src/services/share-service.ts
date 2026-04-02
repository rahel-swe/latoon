import type { ResourceType } from "@contracts/shared/types/resource-type";
import { getRequestContext } from "../context/request-context";
import { BadRequestError } from "../errors/bad-request-error";
import { sharesRepository } from "../repositories/shares-repository";

function requireUserId() {
  const ctx = getRequestContext();
  if (!ctx.user?.id) throw new BadRequestError("User id required");
  return ctx.user.id;
}

export const shareService = {
  async shareResource(resourceId: string, resourceType: ResourceType) {
    const userId = requireUserId();

    const result = await sharesRepository.upsert(
      userId,
      resourceId,
      resourceType,
    );
    const shares = await sharesRepository.findAll(resourceId, resourceType);

    return { result, shares };
  },

  async unshareResource(resourceId: string, resourceType: ResourceType) {
    const userId = requireUserId();

    const result = await sharesRepository.delete(
      userId,
      resourceId,
      resourceType,
    );
    const shares = await sharesRepository.findAll(resourceId, resourceType);

    return { result, shares };
  },

  async getResourceShares(resourceId: string, resourceType: ResourceType) {
    return sharesRepository.findAll(resourceId, resourceType);
  },

  async countResourceShares(resourceId: string, resourceType: ResourceType) {
    return sharesRepository.count(resourceId, resourceType);
  },

  async findHasUserShared(resourceId: string, resourceType: ResourceType) {
    const userId = getRequestContext().user?.id;
    return Boolean(
      await sharesRepository.exists(userId, resourceId, resourceType),
    );
  },

  async getResourceSummary(resourceId: string, resourceType: ResourceType) {
    const count = await sharesRepository.count(resourceId, resourceType);
    const hasUserShared = await this.findHasUserShared(resourceId, resourceType);

    return { count, hasUserShared };
  },

  async deleteResourceShares(resourceId: string, resourceType: ResourceType) {
    return sharesRepository.deleteMany(resourceId, resourceType);
  },
};
