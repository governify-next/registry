# Changelog

## [1.4.0](https://github.com/governify-next/registry/compare/v1.3.0...v1.4.0) (2026-12-17)


### Features

* add middleware integration to check if user is organization admin ([84edf46](https://github.com/governify-next/registry/commit/84edf461f75f783cd486afde322d70fa93d8580a))
* add support for including public agreement templates in organization queries ([7483a56](https://github.com/governify-next/registry/commit/7483a561a0f439ed1237ebfd01c101eaef921776))
* assemble agreement template with events and fetchers configs as a expand mode ([c1d6c67](https://github.com/governify-next/registry/commit/c1d6c678fde88e8ce997f8b9109e5af9c392bb15))
* **collection:** add endpoint to count agreement collections by scope IDs ([e6ade80](https://github.com/governify-next/registry/commit/e6ade809fdc2c4b258b04a41fe2b0a430c534071))
* **collection:** add typed permissions to collection schema ([a568317](https://github.com/governify-next/registry/commit/a568317a5a2ddc0adaa11989ead48112d736b7c3))
* **collection:** autoTracking to check if each collection has active tasks in the auditable version ([b42952f](https://github.com/governify-next/registry/commit/b42952f6f981963b956d2ba91c40d6597aa98055))
* get a template by id checking its public status ([1bc63ee](https://github.com/governify-next/registry/commit/1bc63ee11167c2386933d13c607fc366eb9feb78))
* new release ([371ffb8](https://github.com/governify-next/registry/commit/371ffb8e1ed690a16518b3c3e6d0998804204c6f))
* **permissions:** add endpoint for updating agreement collection permissions ([a4f6c45](https://github.com/governify-next/registry/commit/a4f6c45eb60a82956b694a432b5dcd45e77ecdfe))
* **permissions:** add endpoint to remove role from agreement collection permissions ([fb9ac83](https://github.com/governify-next/registry/commit/fb9ac83d4fa77c2d27d2f94b9433946721212d74))
* **permissions:** add endpoint to retrieve agreement collection permissions ([69bba83](https://github.com/governify-next/registry/commit/69bba8380c668f607fb3e4ccd0017de982c14864))
* **permissions:** deactivate evolutive and consolidated tasks inside terminate version ([211a2b1](https://github.com/governify-next/registry/commit/211a2b12fc987d59d7f2d94e011856cc026ad063))
* **permissions:** enhance agreement collection endpoints to include user-specific allowed actions ([9e9e392](https://github.com/governify-next/registry/commit/9e9e392aeabe1a14befe68f165a2f8036cfd146c))
* **permissions:** implement collection access logic for agreement collections ([0387f7b](https://github.com/governify-next/registry/commit/0387f7b517a20b949391cb8a0be0460bd8a57264))
* **permissions:** middleware for collection permission checks ([5ada1f8](https://github.com/governify-next/registry/commit/5ada1f8a50d82fe2feb1b3c83f390922e8e9016d))
* publish finalized states to kafka ([d92380f](https://github.com/governify-next/registry/commit/d92380fd4da33a1e0e36a207cb6fa50fcca7ff41))


### Bug Fixes

* ensure fetchServiceToken is awaited before starting the server ([3d454ca](https://github.com/governify-next/registry/commit/3d454ca170c509e80a1d4c7d6e202954e27e8ea6))
* unify authentication scheme to BearerAuth across API endpoints ([64f6468](https://github.com/governify-next/registry/commit/64f6468100b29ed467565eff9f1e8e7b948cacf6))
* update state events topic to use the correct version ([59b1890](https://github.com/governify-next/registry/commit/59b18902b4a2b8910dd2bcd5f7be13a9ddf4bc75))

## [1.3.0](https://github.com/governify-next/registry/compare/v1.2.0...v1.3.0) (2026-10-05)


### Features

* new version ([e1b6e8a](https://github.com/governify-next/registry/commit/e1b6e8ae41189e31586d9ba43da9807a6d144fbf))
* secure registry endpoints ([d1d2f4a](https://github.com/governify-next/registry/commit/d1d2f4aa7fcc69e30a4626007b17a50df4815282))
* secure registry endpoints ([229f538](https://github.com/governify-next/registry/commit/229f5386ea108f3ceca773b8e0d5f44323980308))

## [1.2.0](https://github.com/governify-next/registry/compare/v1.1.1...v1.2.0) (2026-09-29)


### Features

* add @oas-tools/oas-telemetry for enhanced telemetry support ([94bbdf4](https://github.com/governify-next/registry/commit/94bbdf4cdf5299bb1f7fc2a52948a382e66a1ea5))
* add evolutive state functionality ([8b0961b](https://github.com/governify-next/registry/commit/8b0961b569ec808a390075e2c3e874b5e6bf6a54))
* add evolutiveWindow support to guarantees ([db498f7](https://github.com/governify-next/registry/commit/db498f7791e66320e78871f9e69d931838bfd963))
* add position field to guarantee model and update retrieval logic for ordering ([5145e17](https://github.com/governify-next/registry/commit/5145e1798d86e887db5fa40232c8634e16bcceed))
* add updatedAt range filtering to states retrieval and validation ([902f868](https://github.com/governify-next/registry/commit/902f868684196263f7e86ea8c1cd6891470d9afd))
* handle service authentication flag ([29868b4](https://github.com/governify-next/registry/commit/29868b41bcefd064c1bf7ccee64892216704efa4))
* new version ([35fd3f2](https://github.com/governify-next/registry/commit/35fd3f200594c2253ddf5fe0ceb68c602eb40ba4))
* rename and update states retrieval to support search functionality with request body ([5067c73](https://github.com/governify-next/registry/commit/5067c739fe4d39f8abd44117c2f7f5d06fff3ad8))


### Bug Fixes

* update OTEL_SERVICE_NAME to 'registry' for correct service identification ([2d7952f](https://github.com/governify-next/registry/commit/2d7952f5f03171c79a142a18758d215682dfdf69))

## [1.1.1](https://github.com/governify-next/registry/compare/v1.1.0...v1.1.1) (2026-09-19)


### Bug Fixes

* new version ([188d2f6](https://github.com/governify-next/registry/commit/188d2f691ad0ea66e5e23eb9899722b74621b48d))

## [1.1.0](https://github.com/governify-next/registry/compare/v1.0.0...v1.1.0) (2026-09-14)

### Features

- add description field to agreement collection and update validations ([744d9a4](https://github.com/governify-next/registry/commit/744d9a4b558f20676b9e59ec3dcaf4019533e472))
- add endpoint to get fetchers of an agreement with consolidation dates ([86d94a1](https://github.com/governify-next/registry/commit/86d94a1212b0654928638ab5cc943c7252028a6b))
- add endpoint to retrieve agreement collections by organization ([48e57b2](https://github.com/governify-next/registry/commit/48e57b2a76176f7c75c2f9280a6cdb491249bae9))
- add integration and unit tests ([b7fe4a5](https://github.com/governify-next/registry/commit/b7fe4a5f24e9550f622241f8cf953b9954c0e381))
- add the generation of consolidated states for auditable versions ([f1987fb](https://github.com/governify-next/registry/commit/f1987fb974c456ae036611ca66b484d60df02617))
- add visualization configuration to signatures ([d668255](https://github.com/governify-next/registry/commit/d6682550be79b3adf5645e16dd0395f4f482b79b))
- agregar endpoint para el fetch directo de las versiones auditables ([ee7b9b7](https://github.com/governify-next/registry/commit/ee7b9b7fd876f6bb677c4cdff04ef049ca0a15c9))
- agregar soporte de expansión en el fetch de versiones auditables ([225782b](https://github.com/governify-next/registry/commit/225782b94f3e594689312e96afc45f720e835691))
- añadir health a validadores en middleware ([6083724](https://github.com/governify-next/registry/commit/6083724c85421c2065aa4e190eb4ab8e498d30ef))
- enhance signature filtering in agreement version processing and validation ([98e761b](https://github.com/governify-next/registry/commit/98e761be368b2b96d5e4dde8fcded8d3c959e2eb))
- implement service authentication ([b6bf5cb](https://github.com/governify-next/registry/commit/b6bf5cb3abd4d9d5609b07ac1378f5ba690866f6))
- manejo de errores ([55bb22d](https://github.com/governify-next/registry/commit/55bb22d413c1ef3b540b8fd823077df539a35588))
- optimize state generation by using Promise.all for concurrent processing ([09f1482](https://github.com/governify-next/registry/commit/09f14826dcceef6ec90c13e67343fe3994018abf))
- refactor fetcher and director integrations, routes for consolid… ([3e497ae](https://github.com/governify-next/registry/commit/3e497ae8bb862973873e6d3a31daec93cc2c8c82))
- refactor fetcher and director integrations, routes for consolidated tasks ([5fe2493](https://github.com/governify-next/registry/commit/5fe2493ffdfe87b3d21a77ca4ed273792cd48698))
- refactor states resolution and tasks integration ([644dded](https://github.com/governify-next/registry/commit/644dded6724ef5ac5f3590736acada9d3ba910de))

### Bug Fixes

- actualizar integración con el collector ([a59362c](https://github.com/governify-next/registry/commit/a59362ce81cc5da44e61062045c632c13f5c9c3b))
- actualizar validaciones de métricas y corregir tipos en IAssembledGuarantee ([5b8d35d](https://github.com/governify-next/registry/commit/5b8d35de863cf9099933f59bfd125282415fa5bf))
- add type extension to type files ([36d3053](https://github.com/governify-next/registry/commit/36d3053f33a1459e5cc177a9ee7055d8cd67e308))
- ajustar el manejo de métricas en el servicio de estados ([7b18db5](https://github.com/governify-next/registry/commit/7b18db54d19b04b6e5ca3b08950c48ccb1d7c4a9))
- cambiar error en el health hacia computer y registros de errores como error en log ([fd8db22](https://github.com/governify-next/registry/commit/fd8db22ced3c5f987a26200d29326faa47263631))
- catch de async y error de build ([e2fd612](https://github.com/governify-next/registry/commit/e2fd612ba412ce8afdeafb6fd398031be703b42d))
- corregir referencias y agregar metricConfig en assembleBySignature ([1c7b1d9](https://github.com/governify-next/registry/commit/1c7b1d956f779ef479def741fd6041efa1fe3251))
- improve logic for determining new version number in agreement version creation ([04e1830](https://github.com/governify-next/registry/commit/04e1830038edea28d6562c5c7cd696897022e2f4))
- integrar interfaces y adaptar metricSchema ([b357f0f](https://github.com/governify-next/registry/commit/b357f0f506d0242abd41bfb5b47421cce92ff4c4))
- make async fetching and update state management ([77ac05e](https://github.com/governify-next/registry/commit/77ac05ecc2afc1673b4b28731ba7b6e7d88a4f43))
- reutilización de window schema para states ([464dc9b](https://github.com/governify-next/registry/commit/464dc9bfe74ac673d3cdba71b2c50b66168d1f89))
- unificar datos de window de entrada y de interfaz de persistencia ([8186d56](https://github.com/governify-next/registry/commit/8186d5662d7b3991ea804b49439e54d172b4cfed))
- unificar schemas de métricas en states y guaranteeTemplate ([3614e81](https://github.com/governify-next/registry/commit/3614e819ec3afed34bb5e4a2366f446670c68595))
- update environment configuration for service authentication ([bd5910d](https://github.com/governify-next/registry/commit/bd5910d56ad098b9f8a8380710e1348fd2aa96fc))

### Miscellaneous Chores

- prepare v1.1.0 release ([2b4f56a](https://github.com/governify-next/registry/commit/2b4f56ac96ea4c553f98df6eb7da539d4a2c1d4e))
- release 1.1.0 ([93d63e6](https://github.com/governify-next/registry/commit/93d63e690c50945c7f84eed2f58fdf8aa93af947))

## 1.0.0 (2026-05-15)

### Features

- actualizar swagger con acuerdo us ([57b5e5d](https://github.com/governify-next/registry/commit/57b5e5d76cd693e19a40acd79f7e861fcd44d8bb))
- actualizar swagger con acuerdo us ([89f5e26](https://github.com/governify-next/registry/commit/89f5e26696dc23158574fc9994a643c9e413a6b8))
- actualizar y borrar roles con endpoints propios ([cff340c](https://github.com/governify-next/registry/commit/cff340cd3a4cdd5623823d0632da64dd8668b600)), closes [#4](https://github.com/governify-next/registry/issues/4)
- adaptación a reporter ([bc133d9](https://github.com/governify-next/registry/commit/bc133d9888a41c9eca7542a8bba4aff1b7fef644))
- add Docker workflow for automated builds and pushes on develop branch ([42b522a](https://github.com/governify-next/registry/commit/42b522a4d7a939fd6c5b2e5e03732901afe178be))
- add role endpoint now takes an array ([d6c5639](https://github.com/governify-next/registry/commit/d6c563952474ce8e5c17e019005c4ebc103a1d9b))
- add role to element's permissions ([680b879](https://github.com/governify-next/registry/commit/680b879134f868dfb5a5752c2b363f9ec4235fcb))
- add route and controller for oidc login ([6cafa8d](https://github.com/governify-next/registry/commit/6cafa8d62d495d037d07ca94420ffc684c7cb5a1))
- add user lookup by email to repo ([141f746](https://github.com/governify-next/registry/commit/141f7464e322b072032d41e4f14af798cab0f50a))
- allow logging with either username or email ([8760fb8](https://github.com/governify-next/registry/commit/8760fb872e81fd0151a0675118da9298158e267f))
- añadir acuerdo a swagger ([715e86e](https://github.com/governify-next/registry/commit/715e86e4cf87538f42e6f105cdd275ca5e4e2d39))
- añadir controlador inicial para la gestión de organizaciones ([0c7e1ba](https://github.com/governify-next/registry/commit/0c7e1bac8fa2c00a52299f513a8114a6df7d5b84))
- añadir displayName ([4fff162](https://github.com/governify-next/registry/commit/4fff162672387961b857707b8330cf50582e28ce))
- añadir endpoint para la creación de roles en una organización ([12bd726](https://github.com/governify-next/registry/commit/12bd7262a9cf87944d0d13439a4ba16a99c61c09)), closes [#4](https://github.com/governify-next/registry/issues/4)
- añadir endpoint para obtener asignaciones de una organización con query ([c90aad9](https://github.com/governify-next/registry/commit/c90aad9f3ec5947977744b031578a03b68bccb99))
- añadir implementación básica en membership para borrado en cascada de roles ([3c4b37b](https://github.com/governify-next/registry/commit/3c4b37b34fcc89daa7996dd3d5122d8e296fea56))
- añadir limit usuarios al env de ejemplo ([2ffbe58](https://github.com/governify-next/registry/commit/2ffbe582da9eba3f55ff68259304dcf36d8ef8fd))
- añadir lógica resto de endpoints ([662a326](https://github.com/governify-next/registry/commit/662a32655ddb6f923ab0bd77aa20ca5470ca0964))
- añadir middlewares y rutas para la gestión de organizaciones ([99d7b9c](https://github.com/governify-next/registry/commit/99d7b9ce005ad9a6ee1cb3c5099f0886ccd8d2fb)), closes [#1](https://github.com/governify-next/registry/issues/1)
- añadir número máximo de roles por organización ([25798c9](https://github.com/governify-next/registry/commit/25798c9e273fdebe9ab05deddd0d8dbacdb65447))
- añadir reconstrucción de respuestas ([285a982](https://github.com/governify-next/registry/commit/285a98282118d845bc9feac87ac04cac09442799))
- añadir restricción en rol y aumentar documentación ([1630af3](https://github.com/governify-next/registry/commit/1630af34228a0c9de15cd2f92a5ec251363620a8))
- añadir servicio inicial para el CRUD de organizaciones ([36bc629](https://github.com/governify-next/registry/commit/36bc6297a4f500829e96a3b304bd9ee8006e6863)), closes [#1](https://github.com/governify-next/registry/issues/1)
- añadir validación de tipo a nivel de middleware y esquema ([662e11d](https://github.com/governify-next/registry/commit/662e11ddb4579897c4db613b41c8790cc293a638))
- basic login ([59be0e4](https://github.com/governify-next/registry/commit/59be0e45e60f040880364ae4743f72e3a0434555))
- basic role add and remove ([ce7d54d](https://github.com/governify-next/registry/commit/ce7d54d79fcc92718f10fd9695dbde5984c10aae))
- borrado en cascada de membership al borrar organización ([a153e5f](https://github.com/governify-next/registry/commit/a153e5f9b6d49ac21126db22a8bd4892cac9b792))
- borrados en cascada y cambios en doc ([58e7d88](https://github.com/governify-next/registry/commit/58e7d882cb584c70c8e124b6b390a17b623f1a28))
- borrar states en cascada ([29fab23](https://github.com/governify-next/registry/commit/29fab239218689bad41ce4d559320fedcee8c105))
- cambios endpoint terminate ([f973825](https://github.com/governify-next/registry/commit/f97382575636471ee88732d960da8865487f4c86))
- createGuaranteeTemplate inicial ([e0a223e](https://github.com/governify-next/registry/commit/e0a223e0b932f28ab3e04545df956d315a0ee22f))
- detalles finales en doc y sanitizador de type ([3e09550](https://github.com/governify-next/registry/commit/3e095502f4b8c3996553dd1f5c62b54c585f3892))
- doc y cambios de seguridad ([9031be5](https://github.com/governify-next/registry/commit/9031be5e3f21cd7acc5cef060c2c899255121005))
- don't return users' passwords on query ([e035329](https://github.com/governify-next/registry/commit/e03532935c39746bbebea279d31e307409dd0c59))
- element parts get/post ([f7866e1](https://github.com/governify-next/registry/commit/f7866e166b346d431a5b9e6cefdbcf5245c2a9af))
- **element:** get/put/delete parts ([a4a8495](https://github.com/governify-next/registry/commit/a4a8495a017ae59ad9c4c70b10731606c8611154))
- endpoints iniciales ([03e157d](https://github.com/governify-next/registry/commit/03e157d0aa2e9c420bce45dae74cbbd11dee8bef))
- enhance MongoDB connection logging and refactor connection handling ([ea6b827](https://github.com/governify-next/registry/commit/ea6b827fcb4ef263f5925b71ce21f2d0847cea41))
- env fields for oidc ([b60e5fb](https://github.com/governify-next/registry/commit/b60e5fb4c73dd7b1550146757fee7cd983208e06))
- first release ([55ba450](https://github.com/governify-next/registry/commit/55ba4503e2efe24aaaed2ebcb411a0439b355fc1))
- hash passwords using bcrypt ([cd8b66f](https://github.com/governify-next/registry/commit/cd8b66f55ef6ecb03a8b54fff4d38b9c68b2da98))
- implement state management for auditable versions with related … ([408a362](https://github.com/governify-next/registry/commit/408a362600045ff82fbac6ab670ed9e2ecbcf8c8))
- implement state management for auditable versions with related services and routes ([1a6bb05](https://github.com/governify-next/registry/commit/1a6bb0505256e4eb4c5674043b98a3ba4760514b))
- implementación base funcional agreement templates ([6673aef](https://github.com/governify-next/registry/commit/6673aef907da59fe7f0dd9aa8948384f92fa5f84))
- implementacion endpoints de funcionalidad extra y thin post ([a9b0f52](https://github.com/governify-next/registry/commit/a9b0f52592402217b0d7aac73ec42e38d69c6c26)), closes [#4](https://github.com/governify-next/registry/issues/4)
- implementación inicial del repositorio de organización ([ce0cbb2](https://github.com/governify-next/registry/commit/ce0cbb2cf4892bbe5915cdc3295a9c6d8194444e)), closes [#1](https://github.com/governify-next/registry/issues/1)
- implementar resto de servicio y controlador inicial ([9a1a550](https://github.com/governify-next/registry/commit/9a1a55091fbeced911e644f246141e899f2d1e39))
- initialize Express API with TypeScript, MongoDB, and Swagger documentation ([98600f7](https://github.com/governify-next/registry/commit/98600f73d5a36d85ef0407f7b0353495daa8ad8e))
- integración usuarios-organización y cambios generales ([16d55ce](https://github.com/governify-next/registry/commit/16d55ce7b9a75ca04ed69474ded2d60eca30f57f))
- manage organization elements ([e26c547](https://github.com/governify-next/registry/commit/e26c5475516dec0348010fea05c9afc7aaf04141))
- mejoras generales ([673ef4d](https://github.com/governify-next/registry/commit/673ef4dfd792b33f834294d9130f27e9dea8e1d0))
- membership role management ([da3cffd](https://github.com/governify-next/registry/commit/da3cffdb11110196958aadd19ec228b4ec3abbd1))
- middleware agreement collection ([0f326c0](https://github.com/governify-next/registry/commit/0f326c058513a9f835a258ba5a1f2414b7032182))
- middleware inicial para el post de un guaranteeTemplate ([f3a322a](https://github.com/governify-next/registry/commit/f3a322a32efeb33fb401e8f726266bda58c543ef))
- minimal JWT auth implementation ([0355af2](https://github.com/governify-next/registry/commit/0355af295ad771964ba36e1eed2ec567508522b4))
- modelo de organización inicial definido ([bbd8c3a](https://github.com/governify-next/registry/commit/bbd8c3a44b3f740c62af493dbd97cfd8c466ac64))
- modelo inicial ([5259601](https://github.com/governify-next/registry/commit/52596016a952ea7995e1a52df4a76aee06700e32))
- move users crud from authenticator ([d281167](https://github.com/governify-next/registry/commit/d2811673e92e05ccdcd5bb82d33ede85e3def492))
- oidc login feature ([7115f1e](https://github.com/governify-next/registry/commit/7115f1ef4919f176cb00f461810aeb5bcf26c96b))
- **organization:** add lookup by id (Required by current architecture) ([c67244d](https://github.com/governify-next/registry/commit/c67244de8cd3e0ab08d6802c10093addadf8d369))
- refactor authentication and user routes, update error logging ([76609ad](https://github.com/governify-next/registry/commit/76609ad75408da945a2dd1130884950343f2fe2b))
- repositorio guaranteeTemplate ([0c1f1e7](https://github.com/governify-next/registry/commit/0c1f1e75370296a0c83fc54524ef11cb1707a9d4))
- resto de middleware base para guarantee template ([b4258c3](https://github.com/governify-next/registry/commit/b4258c3f5685e4b46cf18002ef3087ffae621d1a))
- resto de validaciones ([6bd4356](https://github.com/governify-next/registry/commit/6bd435642b939ccb81b250b91d774708b8fb2e06))
- separar responsabilidad ([273d4b4](https://github.com/governify-next/registry/commit/273d4b43c88d6deedb13bc41d9d661c500a3fae1))
- simplify permissions in elements model ([d6ff08b](https://github.com/governify-next/registry/commit/d6ff08b388ce32001aa4be4e94fafb17fb855fbc))
- swagger docs for user routes ([3af6130](https://github.com/governify-next/registry/commit/3af6130b7403859aa3f0ffabed75e41b0e91276a))
- update environment configuration ([f6f2baa](https://github.com/governify-next/registry/commit/f6f2baa84805124e6250626ddea67f341d5e5a78))
- update environment variables ([73bd5d6](https://github.com/governify-next/registry/commit/73bd5d6d1a3d15d9b31f6b601d4523925d66310a))
- update oidc login routes ([257a45b](https://github.com/governify-next/registry/commit/257a45befb95f1435c3a81864b6b6ccfd250f30f))
- update service authentication and release action workflow ([e3f2d0a](https://github.com/governify-next/registry/commit/e3f2d0a1cf0b554dbed0dd02d6dfbd7259c392c9))
- update user and organization routes reorganization ([2537869](https://github.com/governify-next/registry/commit/25378691b61e8395d997720494573d4a01bfaadb))
- use enum for systemRole, validate inputs ([efa0db6](https://github.com/governify-next/registry/commit/efa0db6fa2ae9b835cb75dfe5d86c02c8cbee095))
- versión inicial de la creación de un agreement template ([1f858de](https://github.com/governify-next/registry/commit/1f858de492086920a5c6090b993fd8071b750d45))

### Bug Fixes

- cambiar tipo a enum ([df455e9](https://github.com/governify-next/registry/commit/df455e9a7659a4454bead672f6a3d3e6d12ad96e))
- check field existance by name, not by all properties ([3823b90](https://github.com/governify-next/registry/commit/3823b90afc54c5da91ac29add480c6cee5c49b40))
- enable quiet mode for dotenv configuration ([78da861](https://github.com/governify-next/registry/commit/78da8613734e9e007ac847a8de89c312df8823a0))
- exclude password hash being returned from user creation ([19ae1a7](https://github.com/governify-next/registry/commit/19ae1a76cbcd7a084c90385017664a0d5d1fede1))
- fields is an array of the orgs' ([41a00c4](https://github.com/governify-next/registry/commit/41a00c49a5d652e38536d63b840c2a0cbee43924))
- mejora de la validación de la expresión matemática ([6c4fb86](https://github.com/governify-next/registry/commit/6c4fb8633b1a4ae822a73adfd59876dc97dda65a))
- organization role validator ([d175b1f](https://github.com/governify-next/registry/commit/d175b1f6d268cd963f71c7830f415cd376f69ef6))
- typo ([3d98b2f](https://github.com/governify-next/registry/commit/3d98b2f68290cb40ac44e0ef4d6bad47874c5c52))
- update Docker image tag to governifynext/registry:develop ([c8c55a5](https://github.com/governify-next/registry/commit/c8c55a5b36fa76ae3e2a345d5ec08bf91a2fcf46))
- validate if user has role or not ([4ae9506](https://github.com/governify-next/registry/commit/4ae9506274376f02e143bc8f2ff5fea768a662eb))
